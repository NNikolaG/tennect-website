import { audiences, getPagePath } from "../audience-paths";
import { getContent, type Locale } from "../i18n";
import { tennisGuidesContent } from "../i18n/tennis-guides";
import { absoluteUrl } from "../site-url";
import { guidesFor } from "../tennis-guides";
import { FinalDownload } from "./FinalDownload";
import { GuideCards } from "./GuideCards";
import { GoogleAnalytics } from "./GoogleAnalytics";
import { SiteChrome } from "./SiteChrome";
import { StructuredData } from "./StructuredData";
import styles from "./TennisGuide.module.css";

export function GuideLibrary({ locale }: { locale: Locale }) {
  const { common, library, guides } = tennisGuidesContent[locale];
  const { finalCta, htmlLang } = getContent(locale);
  const collection = {
    "@type": "CollectionPage",
    name: library.heading,
    description: library.description,
    inLanguage: htmlLang,
    url: absoluteUrl(getPagePath(locale, "guides")),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: audiences.flatMap(guidesFor).map((id, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: guides[id].title,
        url: absoluteUrl(getPagePath(locale, id)),
      })),
    },
  };

  return (
    <SiteChrome locale={locale} page="guides">
      <StructuredData schemas={[collection]} />
      <header className={styles.libraryIntro}>
        <h1>{library.heading}</h1>
        <nav aria-label={library.nav}>
          {audiences.map((audience) => (
            <a key={audience} href={`#${audience}`}>{common[audience]} <span aria-hidden="true">↓</span></a>
          ))}
        </nav>
      </header>
      <GoogleAnalytics lang={htmlLang} />
      {audiences.map((audience) => (
        <GuideCards key={audience} locale={locale} audience={audience} catalog />
      ))}
      <FinalDownload locale={locale} copy={finalCta} />
    </SiteChrome>
  );
}
