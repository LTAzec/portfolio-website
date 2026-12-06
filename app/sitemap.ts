import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/projects", "/contact"];
  return paths.flatMap((path) => {
    const en = new URL(path, site.url).href;
    const nl = new URL(path === "/" ? "/nl" : "/nl" + path, site.url).href;
    const alternates = { languages: { en, nl, "x-default": en } };
    return [{ url: en, alternates }, { url: nl, alternates }];
  });
}
