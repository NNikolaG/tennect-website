import { appStoreUrl, googlePlayUrl, smartDownloadUrl } from "../download-links";
import { getContent, localePaths, type Locale } from "../i18n";
import { audienceContent } from "../i18n/audience-content";
import { getSeoFeatureList } from "../product-features";
import { showCommunityMap } from "../site-visibility";
import { absoluteUrl } from "../site-url";
import { ActionIcon } from "./ActionIcon";
import { AboutTennect } from "./AboutTennect";
import { AudienceHero } from "./AudienceHero";
import { CommunityMap } from "./CommunityMap";
import { FinalDownload } from "./FinalDownload";
import { SiteChrome } from "./SiteChrome";

const globalIdentitySchemas = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Tennect",
    url: absoluteUrl("/"),
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Tennect",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/media/tennect-icon.png"),
    email: "tennect@outlook.com",
  },
];

export function TennectHome({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const questionHref = `mailto:tennect@outlook.com?subject=${encodeURIComponent(
    `Tennect — ${content.faq.ask}`,
  )}`;
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Tennect",
    applicationCategory: "SportsApplication",
    operatingSystem: ["iOS", "Android"],
    inLanguage: content.htmlLang,
    description: content.schema.description,
    featureList: getSeoFeatureList(content.schema.features),
    image: absoluteUrl("/og.png"),
    url: absoluteUrl(localePaths[locale]),
    installUrl: [appStoreUrl, googlePlayUrl],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: content.htmlLang,
    mainEntity: content.faq.items.map((faq) => ({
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
      {structuredData.map((schema) => (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          key={schema["@type"]}
        />
      ))}
      <AudienceHero locale={locale} page="home" />
      {showCommunityMap && (
        <CommunityMap content={content.community} downloadUrl={smartDownloadUrl} locale={locale} />
      )}
      <AboutTennect copy={audienceContent[locale].home.about} />
      <section className="faq" id="faq">
        <div className="faq-heading">
          <p className="section-kicker">{content.faq.kicker}</p>
          <h2>{content.faq.title}</h2>
          <a href={questionHref}>
            {content.faq.ask} <ActionIcon name="email" />
          </a>
        </div>
        <div className="faq-list">
          {content.faq.items.map((faq, index) => (
            <details key={faq.question}>
              <summary>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {faq.question}
                <b aria-hidden="true">+</b>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <FinalDownload locale={locale} copy={content.finalCta} showStores />
    </SiteChrome>
  );
}
