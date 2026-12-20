import Image from "next/image";
import { getPagePath } from "../audience-paths";
import { getContent, type Locale } from "../i18n";
import { audienceContent } from "../i18n/audience-content";
import { tennisGuidesContent } from "../i18n/tennis-guides";
import { guideTopics, type GuideId } from "../tennis-guides";
import type { phoneScreen } from "../showcase-media";
import { FinalDownload } from "./FinalDownload";
import { GuideCards } from "./GuideCards";
import { PhoneFrame } from "./PhoneFrame";
import { DownloadLink, SiteChrome } from "./SiteChrome";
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
          alt={alt} sizes="(max-width: 600px) 230px, 260px" preload={preload} />
      </PhoneFrame>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function TennisGuide({ locale, guide }: { locale: Locale; guide: GuideId }) {
  const { common, guides } = tennisGuidesContent[locale];
  const copy = guides[guide];
  const topic = guideTopics[guide];
  const parent = getPagePath(locale, topic.audience);
  const download = getContent(locale).nav.download;
  return (
    <SiteChrome locale={locale} page={guide}>
      <article className={styles.guide} data-tennis-guide={guide} data-tone={topic.tone}>
        <nav className={styles.breadcrumb} aria-label={common.breadcrumb}>
          <ol>
            <li><a href={parent}>{audienceContent[locale].pages[topic.audience].label}</a></li>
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
            <a className={styles.featureLink} href={`${parent}#${topic.feature}`} data-guide-feature-link>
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
        <GuideCards locale={locale} exclude={guide} />
      </article>
      <FinalDownload locale={locale} copy={{ ...copy.cta, kicker: common.downloadKicker, button: download }} />
    </SiteChrome>
  );
}
