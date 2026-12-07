"use client";

import { useRef, useState, type FormEvent } from "react";

type Topic = { id: string; label: string; example: string };

export type InquiryCopy = {
  legend: string;
  name: string;
  replyEmail: string;
  send: string;
  sending: string;
  sent: string;
  failed: string;
  limited: string;
  privacy: string;
  company: string;
  optional: string;
  details: string;
  placeholder: string;
  hint: string;
  open: string;
  copy: string;
  copied: string;
  copyError: string;
  opened: string;
  missing: string;
  subject: string;
};

const inputClass = "w-full rounded-md border border-border bg-charcoal/60 px-3.5 py-3 text-base text-foreground placeholder:text-muted focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function ProjectInquiry({ email, topics, copy }: { email: string; topics: Topic[]; copy: InquiryCopy }) {
  const [status, setStatus] = useState("");
  const [manualCopy, setManualCopy] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const sending = useRef(false);
  const attempt = useRef<{ content: string; id: string } | null>(null);

  function getDraft(form: HTMLFormElement) {
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const topic = topics.find(({ id }) => id === values.get("topic"));
    const name = String(values.get("name") ?? "").trim();
    const replyEmail = String(values.get("replyEmail") ?? "").trim();
    const company = String(values.get("company") ?? "").trim();
    const details = String(values.get("details") ?? "").trim();
    if (!topic || !name || !replyEmail || !details) {
      setStatus(copy.missing);
      return;
    }

    return {
      fields: { topic: topic.id, name, replyEmail, company, details, office: String(values.get("office") ?? "") },
      subject: copy.subject + ": " + topic.label,
      body: [
        copy.legend + " " + topic.label,
        copy.name + ": " + name,
        copy.replyEmail + ": " + replyEmail,
        ...(company ? [copy.company + ": " + company] : []),
        "",
        details,
      ].join("\r\n"),
    };
  }

  function openEmail(form: HTMLFormElement | null) {
    if (!form) return;
    const draft = getDraft(form);
    if (!draft) return;
    const href = "mailto:" + email + "?subject=" + encodeURIComponent(draft.subject) + "&body=" + encodeURIComponent(draft.body);
    setStatus(copy.opened);
    window.location.assign(href);
  }

  async function sendEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const draft = getDraft(form);
    if (!draft) return;
    sending.current = true;
    setPending(true);
    setFailed(false);
    setStatus("");
    setManualCopy("");
    try {
      const content = JSON.stringify(draft.fields);
      if (attempt.current?.content !== content) attempt.current = { content, id: crypto.randomUUID() };
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...draft.fields, submissionId: attempt.current.id }),
        signal: AbortSignal.timeout(12000),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        setFailed(true);
        setStatus(response.status === 429 ? copy.limited : copy.failed);
        return;
      }
      form.reset();
      attempt.current = null;
      setStatus(copy.sent);
    } catch {
      setFailed(true);
      setStatus(copy.failed);
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  async function copyEmail(form: HTMLFormElement | null) {
    if (!form) return;
    const draft = getDraft(form);
    if (!draft) return;
    const message = draft.subject + "\n\n" + draft.body;
    try {
      await navigator.clipboard.writeText(message);
      setManualCopy("");
      setStatus(copy.copied);
    } catch {
      setManualCopy(message);
      setStatus(copy.copyError);
    }
  }

  return (
    <form className="space-y-6" onSubmit={sendEmail}>
      <div hidden aria-hidden="true"><label>Office<input name="office" autoComplete="off" tabIndex={-1} /></label></div>
      <fieldset>
        <legend className="mb-3 text-sm font-medium text-foreground">{copy.legend}</legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {topics.map((topic) => (
            <label key={topic.id} className="flex cursor-pointer items-start gap-3 rounded-lg border border-border bg-charcoal/50 px-3.5 py-3 transition-colors hover:border-border-strong has-checked:border-accent has-checked:bg-accent/10 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
              <input type="radio" name="topic" value={topic.id} required className="mt-1 h-4 w-4 shrink-0 accent-accent" />
              <span>
                <span className="block text-sm font-medium text-foreground">{topic.label}</span>
                <span className="mt-0.5 block text-sm leading-snug text-muted">{topic.example}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="block text-sm font-medium">{copy.name} <span aria-hidden="true">*</span></span>
          <input className={inputClass} name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label className="space-y-2">
          <span className="block text-sm font-medium">{copy.company} <span className="font-normal text-muted">({copy.optional})</span></span>
          <input className={inputClass} name="company" autoComplete="organization" maxLength={120} />
        </label>
      </div>

      <label className="block space-y-2">
        <span className="block text-sm font-medium">{copy.replyEmail} <span aria-hidden="true">*</span></span>
        <input className={inputClass} name="replyEmail" type="email" autoComplete="email" maxLength={254} required />
      </label>

      <label className="block space-y-2">
        <span className="block text-sm font-medium">{copy.details} <span aria-hidden="true">*</span></span>
        <textarea className={inputClass} name="details" rows={5} maxLength={900} placeholder={copy.placeholder} required />
      </label>

      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-muted">{copy.privacy}</p>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <button type="submit" disabled={pending} className="min-h-11 cursor-pointer rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
            {pending ? copy.sending : copy.send}
          </button>
          {failed && <>
            <button type="button" onClick={(event) => openEmail(event.currentTarget.form)} className="min-h-11 cursor-pointer rounded-md border border-border-strong px-4 py-2.5 text-sm font-medium text-foreground hover:bg-charcoal-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
              {copy.open}
            </button>
            <button type="button" onClick={(event) => void copyEmail(event.currentTarget.form)} className="min-h-11 cursor-pointer rounded-md border border-border-strong px-4 py-2.5 text-sm font-medium text-foreground hover:bg-charcoal-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
              {copy.copy}
            </button>
          </>}
        </div>
        <p role="status" className="text-sm leading-relaxed text-muted">{status}</p>
        {manualCopy && <textarea aria-label={copy.copy} readOnly rows={5} value={manualCopy} onFocus={(event) => event.currentTarget.select()} className={inputClass} />}
      </div>
    </form>
  );
}
