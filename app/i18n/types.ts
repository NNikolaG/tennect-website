import type { Audience } from "../audience-paths";
import type { CommunityCityId } from "../community-locations";
import type { DetailScreenId, ShowcaseAudience, ShowcaseFeatureId } from "../feature-showcase";
import type { LiveProductFeatureId } from "../product-features";

export const locales = ["en", "sr", "ru"] as const;

export type Locale = (typeof locales)[number];

export type FeatureSlide = {
  title: string;
  alt: string;
  details: [string, string, string];
  options?: [string, string, string];
};

type FeatureContent = FeatureSlide & {
  eyebrow: string;
  copy: string;
};

export type FaqContent = {
  page: Audience | "home";
  question: string;
  answer: string;
};

export type SiteContent = {
  htmlLang: string;
  localeLabel: string;
  languageNames: Record<Locale, string>;
  aria: {
    home: string;
    primaryNav: string;
    mobileNav: string;
    openNav: string;
    selectLanguage: string;
    profilePreview: string;
    features: string;
    seoUses: string;
    legalNav: string;
    backToTop: string;
    closeFeature: string;
    nextSlide: string;
    previousSlide: string;
    slide: string;
    slideOf: string;
  };
  nav: {
    features: string;
    faq: string;
    download: string;
    menu: string;
  };
  hero: {
    eyebrow: string;
    title: [string, string, string];
    copy: string;
    download: string;
    explore: string;
    appStoreBadgeAlt: string;
    googlePlayBadgeAlt: string;
    notes: [string, string, string];
    imageAlt: string;
  };
  intro: Record<ShowcaseAudience, {
    kicker: string;
    title: string;
    copy: string;
  }>;
  community: {
    kicker: string;
    title: string;
    copy: string;
    mapLabel: string;
    cityListLabel: string;
    activeCity: string;
    cta: string;
    statLabels: Record<"players" | "cities" | "community", string>;
    cityNames: Record<CommunityCityId, string>;
  };
  featureDialog: {
    kicker: string;
    openLabel: string;
  };
  features: Record<ShowcaseFeatureId, FeatureContent>;
  featureSlides: Record<DetailScreenId, FeatureSlide>;
  seo: {
    kicker: string;
    title: string;
    copy: string;
    keywords: [string, string, string, string, string, string];
  };
  faq: {
    kicker: string;
    title: string;
    ask: string;
    items: FaqContent[];
  };
  finalCta: {
    kicker: string;
    title: string;
    copy: string;
    button: string;
  };
  footer: {
    tagline: string;
    contact: string;
    privacy: string;
    terms: string;
  };
  metadata: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  schema: {
    description: string;
    features: Record<LiveProductFeatureId, string>;
  };
};
