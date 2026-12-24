import type { Metadata } from "next";
import { site } from "@/data/site";

export function localizedPath(path: string, locale: string) {
  return locale === "nl" ? (path === "/" ? "/nl" : "/nl" + path) : path;
}

/** Dutch titles already include `| AZEC Digital`; skip the layout template. */
export function localizedTitle(title: string, locale: string): Metadata["title"] {
  return locale === "nl" ? { absolute: title } : title;
}

export function pageAlternates(path: string, locale: string) {
  return {
    canonical: new URL(localizedPath(path, locale), site.url).href,
  };
}
