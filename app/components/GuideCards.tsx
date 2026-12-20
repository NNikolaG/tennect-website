import { getPagePath, type Audience } from "../audience-paths";
import type { Locale } from "../i18n";
import { tennisGuidesContent } from "../i18n/tennis-guides";
import { guideIds, guideTopics, type GuideId } from "../tennis-guides";
import styles from "./TennisGuide.module.css";

export function GuideCards({ locale, audience, exclude }: {
  locale: Locale;
  audience?: Audience;
  exclude?: GuideId;
}) {
  const { common, guides } = tennisGuidesContent[locale];
  const ids = guideIds.filter((id) => id !== exclude && (!audience || guideTopics[id].audience === audience));
  return (
    <section className={styles.library} id="guides" data-guide-library data-audience={audience}
      data-count={ids.length} aria-labelledby="guide-library-title">
      <h2 id="guide-library-title">{exclude ? common.related : common.title}</h2>
      <div className={styles.cards}>
        {ids.map((id) => (
          <a className={styles.guideCard} href={getPagePath(locale, id)} key={id}
            data-guide-link={id} data-tone={guideTopics[id].tone}
            data-analytics-event="select_content" data-analytics-content-type="guide"
            data-analytics-content-id={id} data-analytics-placement={exclude ? "related_guides" : "guide_library"}>
            <p className={styles.cardKicker}>{guides[id].label}</p>
            <h3>{guides[id].title}</h3>
            <p>{guides[id].summary}</p>
            <span className={styles.readLink}>{common.read} <span aria-hidden="true">↗</span></span>
          </a>
        ))}
      </div>
    </section>
  );
}
