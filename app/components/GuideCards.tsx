import Image from "next/image";
import { getPagePath, type Audience } from "../audience-paths";
import type { Locale } from "../i18n";
import { tennisGuidesContent } from "../i18n/tennis-guides";
import { heroImageProps } from "../showcase-media";
import { featuredGuide, guideIds, guideTopics, guidesFor, type GuideId } from "../tennis-guides";
import { PhoneFrame } from "./PhoneFrame";
import styles from "./TennisGuide.module.css";

type GuideCardsProps = { locale: Locale } & (
  | { audience: Audience; catalog?: boolean; exclude?: never }
  | { exclude: GuideId; audience?: never; catalog?: never }
);

export function GuideCards({ locale, audience, exclude, catalog }: GuideCardsProps) {
  const { common, guides, library } = tennisGuidesContent[locale];
  const ids = audience ? guidesFor(audience) : guideIds.filter((id) => id !== exclude);
  const section = catalog ? audience : "guides";
  const heading = catalog ? common[audience] : exclude ? common.related : common.title;
  return (
    <section className={styles.library} id={section} data-guide-library data-audience={audience}
      data-catalog={catalog} data-count={ids.length} aria-labelledby={`${section}-library-title`}>
      <h2 id={`${section}-library-title`} className={catalog && audience === "players" ? "sr-only" : undefined}>{heading}</h2>
      <div className={styles.cards}>
        {ids.map((id) => {
          const featured = catalog && id === featuredGuide;
          const { hero, tone } = guideTopics[id];
          const copy = guides[id];
          return (
            <a className={styles.guideCard} href={getPagePath(locale, id)} key={id}
              aria-labelledby={`guide-${id}`} data-featured={featured || undefined} data-guide-link={id} data-tone={tone}
              data-analytics-event="select_content" data-analytics-content-type="guide"
              data-analytics-content-id={id} data-analytics-placement={exclude ? "related_guides" : "guide_library"}>
              <div className={styles.cardCopy}>
                <p className={styles.cardKicker}>{copy.label}</p>
                <h3 id={`guide-${id}`}>{copy.title}</h3>
                <p>{copy.summary}</p>
                <span className={styles.readLink}>{common.read} <span aria-hidden="true">↗</span></span>
              </div>
              {featured && (
                <Image className={styles.cover} src="/media/coach-demo-forehand.webp"
                  width={960} height={720} alt={library.photoAlt} sizes="(max-width: 800px) 100vw, 49vw"
                  {...heroImageProps} />
              )}
              {catalog && audience === "coaches" && (
                <PhoneFrame className={styles.coachScreen}>
                  <Image src={hero.image} width={hero.width} height={hero.height}
                    sizes="auto, 220px" alt={copy.hero.alt} />
                </PhoneFrame>
              )}
            </a>
          );
        })}
      </div>
    </section>
  );
}
