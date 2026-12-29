const MAX_BYTES = 8192;
const ALLOWED_ORIGINS = new Set(["https://azecdigital.com", "https://www.azecdigital.com"]);
const categories = new Map([
  ["website", "Website"], ["automation", "Automatisatie"], ["ai", "AI of tool op maat"], ["other", "Overige vraag"],
]);
const rate = new Map<string, { started: number; count: number }>();

export const runtime = "nodejs";
export const preferredRegion = "fra1";

function result(status: number) {
  return Response.json({ ok: status === 200 }, { status, headers: { "Cache-Control": "no-store" } });
}

function permitted(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin || req.headers.get("sec-fetch-site") === "cross-site") return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  return process.env.VERCEL_ENV !== "production" && origin === new URL(req.url).origin;
}

function allowedRate(req: Request) {
  // Best-effort per warm instance; a fixed recipient and the provider quota are additional safeguards.
  const key = req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim().slice(0, 80) || "unknown";
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  if (rate.size >= 4096) {
    for (const [ip, entry] of rate) if (now - entry.started >= windowMs) rate.delete(ip);
    if (rate.size >= 4096 && !rate.has(key)) return false;
  }
  const entry = rate.get(key);
  if (!entry || now - entry.started >= windowMs) {
    rate.set(key, { started: now, count: 1 });
    return true;
  }
  if (entry.count >= 5) return false;
  entry.count += 1;
  return true;
}

async function parseBody(req: Request): Promise<Record<string, unknown> | null> {
  const announcedLength = Number(req.headers.get("content-length") || 0);
  if (announcedLength > MAX_BYTES || !req.body) return null;
  const reader = req.body.getReader();
  const buffer = new Uint8Array(MAX_BYTES);
  let length = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.byteLength > MAX_BYTES) {
        await reader.cancel();
        return null;
      }
      buffer.set(value, length);
      length += value.byteLength;
    }
    const value: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, length)));
    return value !== null && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

function field(value: unknown, max: number, optional = false): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length <= max && (optional || trimmed.length > 0) ? trimmed : null;
}

export async function POST(req: Request) {
  if (!permitted(req)) return result(403);
  if (req.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return result(415);
  const input = await parseBody(req);
  if (!input) return result(400);
  if (typeof input.office === "string" && input.office.trim()) return result(200);

  const category = typeof input.topic === "string" && categories.get(input.topic);
  const name = field(input.name, 100);
  const email = field(input.replyEmail, 254);
  const company = field(input.company, 120, true);
  const details = field(input.details, 900);
  if (!category || !name || !email || company === null || !details ||
      !/^[^\s@<>(),;:"]+@[^\s@<>(),;:"\.]+(?:\.[^\s@<>(),;:"\.]+)+$/u.test(email) ||
      /[\r\n]/.test(name + company)) return result(400);
  if (!allowedRate(req)) return result(429);

  const key = process.env.RESEND_API_KEY;
  if (!key) return result(503);
  const submissionId = typeof input.submissionId === "string" && /^[a-f0-9-]{36}$/i.test(input.submissionId)
    ? input.submissionId : undefined;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        ...(submissionId ? { "Idempotency-Key": "azec-contact/" + submissionId } : {}),
      },
      body: JSON.stringify({
        from: "AZEC Digital <contact@azecdigital.com>",
        to: ["info.azecdigital@gmail.com"],
        reply_to: email,
        subject: "AZEC websiteaanvraag: " + category,
        text: ["Onderwerp: " + category, "Naam: " + name, "E-mail: " + email,
          ...(company ? ["Bedrijf: " + company] : []), "", "Bericht:", details].join("\n"),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("AZEC contact delivery failed", response.status);
      return result(502);
    }
    return result(200);
  } catch {
    console.error("AZEC contact delivery unavailable");
    return result(502);
  }
}
