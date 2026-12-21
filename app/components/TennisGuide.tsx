import Image from "next/image";
import { getPagePath } from "../audience-paths";
import { guideLinkProps } from "../guide-links";
import { getContent, type Locale } from "../i18n";
import { tennisGuidesContent } from "../i18n/tennis-guides";
import { tennectOrganization } from "../seo";
import { absoluteUrl } from "../site-url";
import { guideTopics, nextGuide, type GuideId } from "../tennis-guides";
import { heroImageProps, type phoneScreen } from "../showcase-media";
import { FinalDownload } from "./FinalDownload";
import { GoogleAnalytics } from "./GoogleAnalytics";
import { PhoneFrame } from "./PhoneFrame";
import { DownloadLink, SiteChrome } from "./SiteChrome";
import { StructuredData } from "./StructuredData";
import styles from "./TennisGuide.module.css";

function GuideScreen({ screen, alt, caption, preload = false, id }: {
  screen: ReturnType<typeof phoneScreen>;
  alt: string;
  caption: string;
  preload?: boolean;
  id?: string;
}) {
  return (
    <figure className={styles.screen} id={id}>
      <PhoneFrame>
        <Image src={screen.image} width={screen.width} height={screen.height}
          alt={alt} sizes="(max-width: 600px) 214px, 242px" {...(preload && heroImageProps)} />
      </PhoneFrame>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function TennisGuide({ locale, guide }: { locale: Locale; guide: GuideId }) {
  const { common, guides, library } = tennisGuidesContent[locale];
  const copy = guides[guide];
  const topic = guideTopics[guide];
  const parent = getPagePath(locale, "guides");
  const parentLabel = library.nav;
  const next = nextGuide[guide];
  const { htmlLang, nav: { download } } = getContent(locale);
  const url = absoluteUrl(getPagePath(locale, guide));
  const article = {
    "@type": "Article",
    url,
    mainEntityOfPage: url,
    inLanguage: htmlLang,
    headline: copy.title,
    description: copy.summary,
    image: [topic.hero, ...topic.screens].map(({ image }) => absoluteUrl(image)),
    author: tennectOrganization,
    publisher: tennectOrganization,
  };
  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: parentLabel, item: absoluteUrl(parent) },
      { "@type": "ListItem", position: 2, name: copy.label, item: url },
    ],
  };
  return (
    <SiteChrome locale={locale} page={guide}>
      <StructuredData schemas={[article, breadcrumbs]} />
      <article className={styles.guide} data-tennis-guide={guide} data-tone={topic.tone}>
        <nav className={styles.breadcrumb} aria-label={common.breadcrumb}>
          <ol>
            <li><a href={parent}>{parentLabel}</a></li>
            <li aria-current="page">{copy.label}</li>
          </ol>
        </nav>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className="section-kicker">{common[topic.audience]}</p>
            <h1>{copy.title}</h1>
            <p className={styles.lead}>{copy.lead}</p>
            <div className={styles.actions}>
              <DownloadLink className={`button ${topic.tone === "forest" ? "button-lime" : "button-dark"}`}
                locale={locale} placement={`guide_${guide}_hero`}>
                {download}
              </DownloadLink>
              <a className={styles.textLink} href="#training-steps">{common.explore} <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <GoogleAnalytics lang={htmlLang} />
          <div className={styles.heroVisual}>
            <GuideScreen screen={topic.hero} {...copy.hero} preload />
          </div>
        </header>
        <section className={styles.steps} id="training-steps" aria-labelledby="guide-steps-title">
          <div>
            <h2 id="guide-steps-title">{common.steps}</h2>
            <ol className={styles.stepList}>
              {copy.steps.map((step, index) => (
                <li key={step.title}>
                  <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div><h3>{step.title}</h3><p>{step.copy}</p></div>
                </li>
              ))}
            </ol>
            <p className={styles.requestNote}>{copy.note}</p>
            <a className={styles.featureLink} href={`${getPagePath(locale, topic.audience)}#${topic.feature}`} data-guide-feature-link>
              {copy.featureLink} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <aside className={styles.shortcut} aria-labelledby="guide-evidence-title">
            <h3 id="guide-evidence-title">{copy.evidence.title}</h3>
            <p>{copy.evidence.copy}</p>
            {topic.screens.length > 1 && (
              <nav className={styles.screenNav} aria-label={common.screenNav}>
                {topic.screens.map((_, index) => (
                  <a href={`#guide-screen-${index + 1}`} key={index}>
                    {index + 1}. {copy.evidence.screens[index].caption}
                  </a>
                ))}
              </nav>
            )}
            <div className={styles.screenRail} tabIndex={topic.screens.length > 1 ? 0 : undefined}
              role="region" aria-label={common.screenNav}>
              {topic.screens.map((screen, index) => (
                <GuideScreen key={screen.image} screen={screen} {...copy.evidence.screens[index]} id={`guide-screen-${index + 1}`} />
              ))}
            </div>
          </aside>
        </section>
        <section className={styles.faq} aria-labelledby="guide-faq-title">
          <h2 id="guide-faq-title">{common.faq}</h2>
          <div>
            {copy.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
        <nav className={styles.more} aria-label={library.nav}>
          <a href={parent} className={styles.textLink}><span aria-hidden="true">←</span> {common.all}</a>
          {next && (
            <a className={styles.next} {...guideLinkProps(locale, next, "next_guide")}>
              <span>{common.related}</span>
              <strong>{guides[next].title} <span aria-hidden="true">→</span></strong>
            </a>
          )}
        </nav>
      </article>
      <FinalDownload locale={locale} copy={{ ...copy.cta, kicker: common.downloadKicker, button: download }} />
    </SiteChrome>
  );
}
