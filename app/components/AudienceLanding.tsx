import { getPagePath, type Audience } from "../audience-paths";
import { getContent, type Locale } from "../i18n";
import { audienceContent } from "../i18n/audience-content";
import { AudienceHero } from "./AudienceHero";
import { CoachGuide } from "./CoachGuide";
import { GuideCards } from "./GuideCards";
import { FeatureShowcase } from "./FeatureShowcase";
import { FinalDownload } from "./FinalDownload";
import { GalleryShowcase } from "./GalleryShowcase";
import { SiteChrome } from "./SiteChrome";
import styles from "./Audience.module.css";

function PlayerGuides({ locale }: { locale: Locale }) {
  const content = getContent(locale);

  return (
    <>
      <section className="intro" id="features" aria-labelledby="guides-title">
        <div>
          <p className="section-kicker">{content.intro.kicker}</p>
          <h2 id="guides-title">{content.intro.title}</h2>
        </div>
        <p>{content.intro.copy}</p>
      </section>
      <FeatureShowcase
        features={content.features}
        dialogKicker={content.featureDialog.kicker}
        closeLabel={content.aria.closeFeature}
        locale={locale}
        openLabel={content.featureDialog.openLabel}
        sectionLabel={content.aria.features}
      />
      <GuideCards locale={locale} audience="players" />
      <section className="steps" id="how-it-works" aria-labelledby="steps-title">
        <div className="steps-heading">
          <p className="section-kicker">{content.steps.kicker}</p>
          <h2 id="steps-title">{content.steps.title}</h2>
        </div>
        <ol className="steps-list">
          {content.steps.items.map((step, index) => (
            <li key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <GalleryShowcase
        closeLabel={content.aria.closeFeature}
        gallery={content.gallery}
        locale={locale}
        nextSlideLabel={content.aria.nextSlide}
        previousSlideLabel={content.aria.previousSlide}
        slideLabel={content.aria.slide}
        slideOfLabel={content.aria.slideOf}
      />
    </>
  );
}

export function AudienceLanding({ locale, audience }: { locale: Locale; audience: Audience }) {
  const { pages } = audienceContent[locale];
  const other = audience === "players" ? "coaches" : "players";

  return (
    <SiteChrome locale={locale} page={audience}>
      <AudienceHero locale={locale} page={audience} />
      {audience === "players" ? <PlayerGuides locale={locale} /> : (
        <>
          <GuideCards locale={locale} audience="coaches" />
          <CoachGuide locale={locale} />
        </>
      )}
      <FinalDownload locale={locale} copy={pages[audience].cta} />
      <aside className={styles.otherRole}>
        <p>{pages[other].invitation}</p>
        <a className="button button-dark" href={getPagePath(locale, other)}>{pages[other].label}</a>
      </aside>
    </SiteChrome>
  );
}
