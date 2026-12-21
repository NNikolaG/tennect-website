import Image from "next/image";
import { guideLinkProps } from "../guide-links";
import { tennisGuidesContent } from "../i18n/tennis-guides";
import { detailScreens, featureShowcase, type ShowcaseAudience, walkthroughs } from "../feature-showcase";
import { getContent, type Locale } from "../i18n";
import { PhoneFrame } from "./PhoneFrame";
import { ShowcaseDialog } from "./ShowcaseDialog";

const tones = ["lime", "forest", "clay", "cream"];

type FeatureShowcaseProps = {
  locale: Locale;
  audience: ShowcaseAudience;
};

export function FeatureShowcase({ locale, audience }: FeatureShowcaseProps) {
  const { aria, features, featureDialog, featureSlides, intro } = getContent(locale);
  const heading = intro[audience];

  return (
    <>
      <section className="intro" id="features" aria-labelledby="features-title">
        <div>
          <p className="section-kicker">{heading.kicker}</p>
          <h2 id="features-title">{heading.title}</h2>
        </div>
        <p>
          {heading.copy}
          {audience === "training" && (
            <a className="beginner-link" {...guideLinkProps(locale, "startTennis", "training_intro")}>
              {tennisGuidesContent[locale].common.beginnerLink}&nbsp;<span aria-hidden="true">→</span>
            </a>
          )}
        </p>
      </section>
      <section className="feature-grid" aria-label={aria.features}>
        {featureShowcase[audience].map((media, index) => {
          const feature = features[media.id];
          const number = String(index + 1).padStart(2, "0");
          const extraSlides = (walkthroughs[media.id] ?? []).map((id) => ({
            ...detailScreens[id],
            ...featureSlides[id],
          }));

          return (
            <article
              className={`feature-card feature-card-${tones[index]}`}
              key={media.id}
              id={`feature-${media.id}`}
              data-feature={media.id}
            >
              <ShowcaseDialog
                locale={locale}
                analyticsId={media.analyticsId}
                aria={aria}
                kicker={`${featureDialog.kicker} · ${number}`}
                openLabel={featureDialog.openLabel}
                slides={[{ ...media, ...feature }, ...extraSlides]}
              />
              <div className="feature-card-top">
                <span>{number}</span>
              </div>
              <p className="card-eyebrow">{feature.eyebrow}</p>
              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>
              <div className="feature-media">
                <PhoneFrame>
                  <Image
                    src={media.image}
                    width={media.width}
                    height={media.height}
                    sizes="auto, (max-width: 1200px) 246px, (max-width: 1500px) 15vw, 246px"
                    alt={feature.alt}
                  />
                </PhoneFrame>
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}
