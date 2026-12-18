import { site } from "@/data/site";

export function localizedPath(path: string, locale: string) {
  return locale === "nl" ? (path === "/" ? "/nl" : "/nl" + path) : path;
}

export function pageAlternates(path: string, locale: string) {
  return {
    canonical: new URL(localizedPath(path, locale), site.url).href,
  };
}
