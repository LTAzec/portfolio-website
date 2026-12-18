"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { name: string; label: string; video: string; poster: string };

export function WebsiteCaseVideo({ name, label, video, poster }: Props) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <video
        ref={(element) => { element?.focus({ preventScroll: true }); }}
        tabIndex={0}
        aria-label={`${label}: ${name}`}
        className="block aspect-square w-full bg-background object-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        src={video}
        poster={poster}
        controls
        autoPlay
        muted
        playsInline
      />
    );
  }
  return (
    <button
      type="button"
      aria-label={`${label}: ${name}`}
      className="group relative grid aspect-square w-full cursor-pointer place-items-center overflow-hidden bg-background focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
      onClick={() => setPlaying(true)}
    >
      <Image src={poster} alt="" fill sizes="(min-width: 1280px) 550px, (min-width: 1024px) 50vw, 100vw" className="object-contain" />
      <span className="relative grid h-14 w-14 place-items-center rounded-full border border-white/40 bg-black/75 text-white shadow-lg transition-transform group-hover:scale-110 group-focus-visible:scale-110" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M7 3.8 16 10l-9 6.2V3.8Z" /></svg>
      </span>
    </button>
  );
}
