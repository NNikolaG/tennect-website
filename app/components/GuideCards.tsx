import Image from "next/image";
import type { Audience } from "../audience-paths";
import { guideLinkProps } from "../guide-links";
import type { Locale } from "../i18n";
import { tennisGuidesContent } from "../i18n/tennis-guides";
import { heroImageProps } from "../showcase-media";
import { featuredGuide, guideTopics, guidesFor } from "../tennis-guides";
import { PhoneFrame } from "./PhoneFrame";
import styles from "./TennisGuide.module.css";

type GuideCardsProps = { locale: Locale; audience: Audience; catalog?: boolean };

export function GuideCards({ locale, audience, catalog }: GuideCardsProps) {
  const { common, guides, library } = tennisGuidesContent[locale];
  const ids = guidesFor(audience).filter((id) => catalog || id !== "startTennis");
  const section = catalog ? audience : "guides";
  const heading = catalog ? common[audience] : common.title;
  return (
    <section className={styles.library} id={section} data-guide-library data-audience={audience}
      data-catalog={catalog} data-count={ids.length} aria-labelledby={`${section}-library-title`}>
      <h2 id={`${section}-library-title`}>{heading}</h2>
      <div className={styles.cards}>
        {ids.map((id) => {
          const featured = catalog && id === featuredGuide;
          const { hero, tone } = guideTopics[id];
          const copy = guides[id];
          return (
            <a className={styles.guideCard} key={id}
              aria-labelledby={`guide-${id}`} data-featured={featured || undefined} data-tone={tone}
              {...guideLinkProps(locale, id, catalog ? "guide_library" : `${audience}_guides`)}>
              <div className={styles.cardCopy}>
                <p className={styles.cardKicker}>{copy.label}</p>
                <h3 id={`guide-${id}`}>{copy.title}</h3>
                <p>{copy.summary}</p>
                <span className={styles.readLink}>{common.read} <span aria-hidden="true">↗</span></span>
              </div>
              {featured && (
                <Image className={styles.cover} src="/media/coach-demo-forehand.webp"
                  width={960} height={720} alt={library.photoAlt} sizes="(max-width: 800px) 100vw, 49vw"
                />
              )}
              {catalog && ids.length === 1 && (
                <PhoneFrame className={styles.cardScreen}>
                  <Image src={hero.image} width={hero.width} height={hero.height}
                    sizes="(max-width: 800px) 186px, 232px" alt={copy.hero.alt}
                    {...(audience === "players" && heroImageProps)} />
                </PhoneFrame>
              )}
            </a>
          );
        })}
      </div>
    </section>
  );
}
