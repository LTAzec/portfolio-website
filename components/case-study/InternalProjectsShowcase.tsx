"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Tag } from "@/components/ui/Tag";
import type {
  CaseStudyVideoRef,
  EditorialImageRef,
  InternalProject,
} from "@/lib/types";
import { ImageLightbox } from "./ImageLightbox";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

export interface InternalProjectWithMedia extends InternalProject {
  discoveredMedia: {
    images: EditorialImageRef[];
    videos: CaseStudyVideoRef[];
  };
}

interface InternalProjectsShowcaseProps {
  projects: InternalProjectWithMedia[];
  eyebrow?: string;
  heading?: string;
  description?: string;
}

/**
 * Multi-project showcase used inside the AZ Turnhout case study.
 *
 *   - Tab strip at the top — mono numerals + names with an accent
 *     underline indicating the active project. Horizontally scrollable
 *     on narrow viewports.
 *   - Content panel below shows the active project's narrative on the
 *     left and a CURATED media column on the right:
 *
 *         ┌─────────────────┬───────────────────────────┐
 *         │                 │     Primary (large)       │
 *         │   Narrative     │   1 video OR hero image   │
 *         │   (eyebrow,     │                           │
 *         │    title,       ├───────────┬───────────────┤
 *         │    context,     │           │               │
 *         │    built,       │ Secondary │  Secondary    │
 *         │    stack,       │           │               │
 *         │    outcome)     ├───────────┼───────────────┤
 *         │                 │           │               │
 *         │                 │ Secondary │  Secondary    │
 *         │                 │           │               │
 *         │                 ├───────────┴───────────────┤
 *         │                 │ + N supporting archived   │
 *         └─────────────────┴───────────────────────────┘
 *
 *   - Files dropped into the project's mediaDir are sorted by filename;
 *     the first matched video (if any) becomes the primary, then up to
 *     four further entries fill the 2x2 grid. Anything past that gets a
 *     subtle "supporting captures archived" indicator instead of a
 *     gallery dump.
 *   - Existing blur zones / masks on EditorialImageRef are preserved.
 */
export function InternalProjectsShowcase({
  projects,
  eyebrow,
  heading,
  description,
}: InternalProjectsShowcaseProps) {
  const t = useTranslations("common");
  const resolvedEyebrow = eyebrow ?? t("internalProjects");
  const resolvedHeading = heading ?? t("fourAppsOneInternship");
  const resolvedDescription = description ?? t("fourAppsDescription");
  const [activeIndex, setActiveIndex] = useState(0);

  if (projects.length === 0) return null;

  const active = projects[activeIndex] ?? projects[0];

  return (
    <section className="border-b border-border py-16 sm:py-24">
      <Container>
        {/* Section header */}
        <div className="flex max-w-3xl flex-col gap-5">
          <span className="text-eyebrow">{resolvedEyebrow}</span>
          <h2 className="text-balance text-[1.875rem] font-medium leading-[1.1] tracking-[-0.022em] text-foreground sm:text-[2.25rem]">
            {resolvedHeading}
          </h2>
          {resolvedDescription && (
            <p className="text-pretty text-[16px] leading-[1.7] text-muted sm:text-[17px]">
              {resolvedDescription}
            </p>
          )}
        </div>

        {/* Tab strip */}
        <div
          role="tablist"
          aria-label={resolvedEyebrow}
          className="mt-12 -mx-6 flex gap-1 overflow-x-auto border-b border-border px-6 [-ms-overflow-style:none] [scrollbar-width:none] sm:-mx-8 sm:gap-2 sm:px-8 lg:-mx-10 lg:px-10 [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((p, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={p.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`internal-panel-${p.id}`}
                id={`internal-tab-${p.id}`}
                onClick={() => setActiveIndex(i)}
                className={cn(
                  "relative flex shrink-0 flex-col items-start gap-1 px-3 py-4 transition-colors duration-200 sm:px-4 sm:py-5",
                  isActive
                    ? "text-foreground"
                    : "text-muted hover:text-foreground/85",
                )}
              >
                <span
                  className={cn(
                    "text-eyebrow text-[9.5px] transition-colors",
                    isActive ? "text-accent" : "text-faint",
                  )}
                >
                  {p.index}
                </span>
                <span className="text-[13.5px] font-medium tracking-[-0.005em] whitespace-nowrap sm:text-[14px]">
                  {p.name}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "absolute -bottom-px left-0 right-0 h-px transition-colors duration-300",
                    isActive ? "bg-accent" : "bg-transparent",
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Active panel */}
        <div
          key={active.id}
          role="tabpanel"
          id={`internal-panel-${active.id}`}
          aria-labelledby={`internal-tab-${active.id}`}
          className="mt-10 transition-opacity duration-300 ease-out sm:mt-14"
        >
          <ProjectPanel project={active} />
        </div>
      </Container>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   Active project panel
   ────────────────────────────────────────────────────────────── */

function ProjectPanel({ project }: { project: InternalProjectWithMedia }) {
  const t = useTranslations("common");
  const curated = curateMedia(project.discoveredMedia);

  // All curated images in display order — used as the lightbox playlist so
  // arrow keys / prev-next buttons cycle through the same set the user sees.
  // Videos are intentionally excluded — they autoplay in-place.
  const lightboxImages = useMemo(() => {
    const out: EditorialImageRef[] = [];
    if (curated.primary?.kind === "image") out.push(curated.primary.ref);
    for (const s of curated.secondary) {
      if (s.kind === "image") out.push(s.ref);
    }
    return out;
  }, [curated]);

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const onOpenImage = useCallback(
    (src: string) => {
      const idx = lightboxImages.findIndex((img) => img.src === src);
      if (idx >= 0) setOpenIndex(idx);
    },
    [lightboxImages],
  );
  const onCloseLightbox = useCallback(() => setOpenIndex(null), []);
  const onLightboxChange = useCallback((idx: number) => setOpenIndex(idx), []);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left column — narrative */}
      <div className="flex flex-col gap-8 lg:col-span-5">
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-eyebrow text-[10px]">
              <span className="text-accent">{project.index}</span>
              <span className="mx-1.5 text-faint">·</span>
              <span>{project.name}</span>
            </span>
            {project.status && (
              <span className="font-mono text-[9.5px] tracking-[0.08em] text-muted uppercase">
                {project.status}
              </span>
            )}
          </div>
          <h3 className="text-balance text-[1.625rem] font-medium leading-[1.15] tracking-[-0.02em] text-foreground sm:text-[1.875rem]">
            {project.name}
          </h3>
          <p className="text-pretty text-[15px] leading-[1.65] text-muted sm:text-[16px]">
            {project.tagline}
          </p>
        </header>

        <NarrativeBlock label={t("contextEyebrow")} paragraphs={project.context} />
        <NarrativeBlock label={t("whatWasBuilt")} paragraphs={project.built} />

        {project.stack.length > 0 && (
          <div className="flex flex-col gap-3">
            <span className="text-eyebrow text-[10px]">{t("stack")}</span>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
          </div>
        )}

        {project.results.length > 0 && (
          <NarrativeBlock label={t("outcome")} paragraphs={project.results} />
        )}
      </div>

      {/* Right column — curated media */}
      <div className="lg:col-span-7">
        {curated.primary || curated.secondary.length > 0 ? (
          <CuratedMediaColumn curated={curated} onOpenImage={onOpenImage} />
        ) : (
          <EmptyMediaNotice />
        )}
      </div>

      {openIndex !== null && lightboxImages.length > 0 && (
        <ImageLightbox
          images={lightboxImages}
          index={openIndex}
          onClose={onCloseLightbox}
          onChange={onLightboxChange}
        />
      )}
    </div>
  );
}

function NarrativeBlock({
  label,
  paragraphs,
}: {
  label: string;
  paragraphs: string[];
}) {
  if (paragraphs.length === 0) return null;
  return (
    <div className="flex flex-col gap-3">
      <span className="text-eyebrow text-[10px]">{label}</span>
      <div className="flex flex-col gap-3">
        {paragraphs.map((p, i) => (
          <p
            key={i}
            className="text-pretty text-[14.5px] leading-[1.7] text-foreground/85 sm:text-[15px]"
          >
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────
   Curation
   Sort by src (which is filename-derived) → prefer first video as
   primary → next four entries are secondary → the rest become a
   subtle "+N archived" indicator.
   ────────────────────────────────────────────────────────────── */

type CuratedMedia =
  | { kind: "video"; ref: CaseStudyVideoRef }
  | { kind: "image"; ref: EditorialImageRef };

interface Curated {
  primary?: CuratedMedia;
  secondary: CuratedMedia[];
  hiddenCount: number;
}

function curateMedia(discovered: {
  images: EditorialImageRef[];
  videos: CaseStudyVideoRef[];
}): Curated {
  const all: CuratedMedia[] = [
    ...discovered.videos.map((v) => ({ kind: "video" as const, ref: v })),
    ...discovered.images.map((i) => ({ kind: "image" as const, ref: i })),
  ].sort((a, b) => a.ref.src.localeCompare(b.ref.src));

  // Prefer a video as the primary — the hero treatment per project.
  const firstVideoIdx = all.findIndex((m) => m.kind === "video");
  let primary: CuratedMedia | undefined;
  if (firstVideoIdx >= 0) {
    primary = all.splice(firstVideoIdx, 1)[0];
  } else if (all.length > 0) {
    primary = all.shift();
  }

  const secondary = all.slice(0, 4);
  const hiddenCount = Math.max(0, all.length - 4);

  return { primary, secondary, hiddenCount };
}

/* ──────────────────────────────────────────────────────────────
   Curated media column (1 primary + up to 4 secondaries + indicator)
   ────────────────────────────────────────────────────────────── */

function CuratedMediaColumn({
  curated,
  onOpenImage,
}: {
  curated: Curated;
  onOpenImage?: (src: string) => void;
}) {
  const t = useTranslations("common");
  const { primary, secondary, hiddenCount } = curated;

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      {primary && (
        <CuratedFrame media={primary} variant="primary" onOpenImage={onOpenImage} />
      )}

      {secondary.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {secondary.map((m) => (
            <CuratedFrame
              key={m.ref.src}
              media={m}
              variant="secondary"
              onOpenImage={onOpenImage}
            />
          ))}
        </div>
      )}

      {hiddenCount > 0 && (
        <p className="text-eyebrow flex items-center gap-2 text-[10px] tracking-[0.12em] text-muted">
          <span aria-hidden className="h-px w-6 bg-faint" />
          <span>
            {hiddenCount === 1
              ? t("supportingCaptureOne", { count: hiddenCount })
              : t("supportingCaptureOther", { count: hiddenCount })}
          </span>
        </p>
      )}
    </div>
  );
}

function CuratedFrame({
  media,
  variant,
  onOpenImage,
}: {
  media: CuratedMedia;
  variant: "primary" | "secondary";
  onOpenImage?: (src: string) => void;
}) {
  const aspect =
    variant === "primary" ? "aspect-[16/10]" : "aspect-[4/3]";
  if (media.kind === "video") {
    return <VideoTile video={media.ref} aspect={aspect} />;
  }
  return (
    <ImageTile
      image={media.ref}
      aspect={aspect}
      variant={variant}
      onOpenImage={onOpenImage}
    />
  );
}

function VideoTile({
  video,
  aspect,
}: {
  video: CaseStudyVideoRef;
  aspect: string;
}) {
  return (
    <figure className="flex flex-col gap-3">
      <div
        className={cn(
          "ring-highlight relative w-full overflow-hidden rounded-xl border border-border bg-charcoal-strong shadow-[0_22px_56px_-26px_rgba(0,0,0,0.7)]",
          aspect,
        )}
      >
        <video
          src={video.src}
          poster={video.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={video.alt}
          className="h-full w-full scale-[1.02] object-cover will-change-transform"
        />
      </div>
      {video.caption && (
        <figcaption className="text-eyebrow flex items-center gap-2 text-[10px]">
          <span className="h-px w-4 bg-faint" />
          <span className="text-muted tracking-[0.04em] normal-case">
            {compactCaption(video.caption)}
          </span>
        </figcaption>
      )}
    </figure>
  );
}

function ImageTile({
  image,
  aspect,
  variant,
  onOpenImage,
}: {
  image: EditorialImageRef;
  aspect: string;
  variant: "primary" | "secondary";
  onOpenImage?: (src: string) => void;
}) {
  const sizes =
    variant === "primary"
      ? "(min-width: 1024px) 560px, 100vw"
      : "(min-width: 1024px) 260px, (min-width: 640px) 45vw, 100vw";

  const clickable = !!onOpenImage;

  return (
    <figure className="flex flex-col gap-3">
      <button
        type="button"
        aria-label={clickable ? `Open ${image.alt} fullscreen` : undefined}
        onClick={clickable ? () => onOpenImage(image.src) : undefined}
        disabled={!clickable}
        className={cn(
          "ring-highlight group relative w-full overflow-hidden rounded-xl border border-border bg-charcoal-strong shadow-[0_18px_48px_-22px_rgba(0,0,0,0.55)] transition-transform duration-300",
          aspect,
          clickable
            ? "cursor-zoom-in hover:border-border-strong"
            : "cursor-default",
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className={cn(
            "object-cover transition-transform duration-500",
            clickable && "group-hover:scale-[1.025]",
          )}
        />
        {image.mask && image.mask !== "none" && (
          <MaskOverlay mask={image.mask} />
        )}
        {image.blurZones?.map((zone, i) => (
          <div
            key={i}
            aria-hidden
            className={cn(
              "pointer-events-none absolute",
              zone.intensity === "strong"
                ? "bg-charcoal-strong/65 backdrop-blur-xl"
                : "bg-charcoal-strong/30 backdrop-blur-md",
            )}
            style={{
              left: `${zone.x}%`,
              top: `${zone.y}%`,
              width: `${zone.w}%`,
              height: `${zone.h}%`,
            }}
          />
        ))}
      </button>
      {image.caption && (
        <figcaption className="text-eyebrow flex items-center gap-2 text-[10px]">
          <span className="h-px w-4 bg-faint" />
          <span className="text-muted tracking-[0.04em] normal-case">
            {compactCaption(image.caption)}
          </span>
        </figcaption>
      )}
    </figure>
  );
}

function MaskOverlay({ mask }: { mask: NonNullable<EditorialImageRef["mask"]> }) {
  const styles: Record<NonNullable<EditorialImageRef["mask"]>, string> = {
    "fade-bottom":
      "bg-gradient-to-b from-transparent via-transparent to-charcoal-strong/95",
    "fade-top":
      "bg-gradient-to-t from-transparent via-transparent to-charcoal-strong/95",
    "fade-edges":
      "bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(11,14,20,0.85)_95%)]",
    none: "",
  };
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", styles[mask])}
    />
  );
}

/** Trim auto-discovered filename captions so they read editorial, not
 *  like a folder dump (`14AantalBatchesUpdateExcel.png` → `AantalBatchesUpdateExcel`). */
function compactCaption(caption: string): string {
  const trimmed = caption
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/^[0-9]+[\s_-]*/, "")
    .replace(/[-_]/g, " ")
    .trim();
  if (!trimmed) return caption;
  if (trimmed.length > 48) return trimmed.slice(0, 45).trim() + "…";
  return trimmed;
}

function EmptyMediaNotice() {
  return (
    <div className="ring-highlight flex h-full min-h-[280px] flex-col items-start justify-center gap-3 rounded-xl border border-dashed border-border-strong/60 bg-charcoal/40 p-8 sm:p-10">
      <span className="text-eyebrow text-[10px] text-accent">Media pending</span>
      <p className="max-w-md text-pretty text-[14px] leading-[1.65] text-muted">
        Screenshots and recordings for this project are being prepared for
        release. They land here automatically as soon as the files are dropped
        into the project folder — no code change required.
      </p>
    </div>
  );
}

