import { appStoreUrl, googlePlayUrl, smartDownloadUrl } from "../download-links";
import { getContent, localePaths, type Locale } from "../i18n";
import { audienceContent } from "../i18n/audience-content";
import { getSeoFeatureList } from "../product-features";
import { getShareImage, tennectOrganization } from "../seo";
import { showCommunityMap } from "../site-visibility";
import { absoluteUrl } from "../site-url";
import { Questions, questionsFor } from "./Questions";
import { AboutTennect } from "./AboutTennect";
import { AudienceHero } from "./AudienceHero";
import { CommunityMap } from "./CommunityMap";
import { FinalDownload } from "./FinalDownload";
import { SiteChrome } from "./SiteChrome";
import { StructuredData } from "./StructuredData";

const globalIdentitySchemas = [
  {
    "@type": "WebSite",
    name: tennectOrganization.name,
    url: tennectOrganization.url,
  },
  {
    ...tennectOrganization,
    email: "tennect@outlook.com",
  },
];

export function TennectHome({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const softwareSchema = {
    "@type": "MobileApplication",
    name: "Tennect",
    applicationCategory: "SportsApplication",
    operatingSystem: ["iOS", "Android"],
    inLanguage: content.htmlLang,
    description: content.schema.description,
    featureList: getSeoFeatureList(content.schema.features),
    image: absoluteUrl(getShareImage(locale, "home").url),
    url: absoluteUrl(localePaths[locale]),
    installUrl: [appStoreUrl, googlePlayUrl],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
  };
  const faqSchema = {
    "@type": "FAQPage",
    inLanguage: content.htmlLang,
    mainEntity: questionsFor(locale, "home").map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  const structuredData = [
    softwareSchema,
    faqSchema,
    ...(locale === "en" ? globalIdentitySchemas : []),
  ];

  return (
    <SiteChrome locale={locale} page="home">
      <StructuredData schemas={structuredData} />
      <AudienceHero locale={locale} page="home" />
      {showCommunityMap && (
        <CommunityMap content={content.community} downloadUrl={smartDownloadUrl} locale={locale} />
      )}
      <AboutTennect copy={audienceContent[locale].home.about} />
      <Questions locale={locale} page="home" />
      <FinalDownload locale={locale} copy={content.finalCta} showStores />
    </SiteChrome>
  );
}
