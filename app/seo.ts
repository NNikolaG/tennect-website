import type { Metadata } from "next";
import { getPageAlternates, getPagePath, type SitePage } from "./audience-paths";
import { getContent, type Locale } from "./i18n";
import { audienceContent } from "./i18n/audience-content";
import { tennisGuidesContent } from "./i18n/tennis-guides";
import { isGuideId } from "./tennis-guides";
import { absoluteUrl, siteUrl } from "./site-url";

export const tennectOrganization = {
  "@type": "Organization",
  name: "Tennect",
  url: absoluteUrl("/"),
  logo: absoluteUrl("/media/tennect-icon.png"),
} as const;

const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  sr: "sr_RS",
  ru: "ru_RU",
};

function getPageCopy(locale: Locale, page: SitePage) {
  if (page === "home") return getContent(locale).metadata;
  if (page === "guides") {
    const { heading, description } = tennisGuidesContent[locale].library;
    return { title: `${heading} | Tennect`, description };
  }
  if (isGuideId(page)) {
    const guide = tennisGuidesContent[locale].guides[page];
    const title = guide.title.includes("Tennect") ? guide.title : `${guide.title} | Tennect`;
    return { title, description: guide.summary };
  }
  return audienceContent[locale].pages[page].metadata;
}

export const shareSize = { width: 1200, height: 630 };

export function getShareImage(locale: Locale, page: SitePage) {
  const alt = page === "home"
    ? audienceContent[locale].home.title
    : getPageCopy(locale, page).title.replace(/ \| Tennect$/, "");
  return { url: `/share/${locale}/${page}.png`, ...shareSize, alt };
}

export function buildPageMetadata(locale: Locale, page: SitePage = "home"): Metadata {
  const content = getContent(locale);
  const metadata = getPageCopy(locale, page);
  const socialTitle = page === "home" ? content.metadata.ogTitle : metadata.title;
  const socialDescription = page === "home" ? content.metadata.ogDescription : metadata.description;
  const pathname = getPagePath(locale, page);
  const image = getShareImage(locale, page);
  const alternateLocale = Object.entries(openGraphLocales)
    .filter(([key]) => key !== locale)
    .map(([, value]) => value);

  return {
    metadataBase: siteUrl,
    title: metadata.title,
    description: metadata.description,
    applicationName: "Tennect",
    authors: [{ name: tennectOrganization.name }],
    category: "sports",
    alternates: {
      canonical: pathname,
      languages: getPageAlternates(page),
    },
    openGraph: {
      type: "website",
      title: socialTitle,
      description: socialDescription,
      siteName: "Tennect",
      locale: openGraphLocales[locale],
      alternateLocale,
      url: pathname,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [image],
    },
  };
}
