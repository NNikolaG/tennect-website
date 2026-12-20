import type { MetadataRoute } from "next";
import { siteSections, getPageAlternates, getPagePath } from "./audience-paths";
import { locales } from "./i18n";
import { absoluteUrl } from "./site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return (["home", ...siteSections] as const).flatMap((page) => {
    const languages = Object.fromEntries(
      Object.entries(getPageAlternates(page)).map(([key, path]) => [key, absoluteUrl(path)]),
    );
    return locales.map((locale) => ({
      url: absoluteUrl(getPagePath(locale, page)),
      changeFrequency: "weekly",
      priority: page === "home" ? (locale === "en" ? 1 : 0.9) : 0.8,
      alternates: { languages },
    }));
  });
}
