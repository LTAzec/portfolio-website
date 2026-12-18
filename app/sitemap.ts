import type { MetadataRoute } from "next";
import { projectSlugs } from "@/data/projects";
import { servicePaths } from "@/data/services-seo";
import { localizedPath } from "@/lib/seo";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/projects", "/contact", ...Object.values(servicePaths), ...projectSlugs.map((slug) => `/projects/${slug}`)];
  return paths.flatMap((path) => {
    const en = new URL(path, site.url).href;
    const nl = new URL(localizedPath(path, "nl"), site.url).href;
    const alternates = { languages: { en, nl, "x-default": en } };
    return [{ url: en, alternates }, { url: nl, alternates }];
  });
}
