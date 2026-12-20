"use client";

import Image from "next/image";
import { useState } from "react";
import { featureShowcase, type ShowcaseFeatureId } from "../feature-showcase";
import type { Locale, SiteContent } from "../i18n";
import { PhoneFrame } from "./PhoneFrame";
import { ActionIcon } from "./ActionIcon";
import { ShowcaseDialog } from "./ShowcaseDialog";

type FeatureShowcaseProps = {
  features: SiteContent["features"];
  dialogKicker: string;
  closeLabel: string;
  locale: Locale;
  openLabel: string;
  sectionLabel: string;
};

export function FeatureShowcase({
  features,
  dialogKicker,
  closeLabel,
  locale,
  openLabel,
  sectionLabel,
}: FeatureShowcaseProps) {
  const [selectedId, setSelectedId] = useState<ShowcaseFeatureId | null>(null);
  const selectedIndex = featureShowcase.findIndex(({ id }) => id === selectedId);
  const selectedMedia = featureShowcase[selectedIndex];
  const selectedFeature = selectedMedia && features[selectedMedia.id];

  return (
    <>
      <section className="feature-grid" aria-label={sectionLabel}>
        {featureShowcase.map((media, index) => {
          const feature = features[media.id];
          const preview = (
            <Image
              src={media.image}
              width={media.width}
              height={media.height}
              sizes={media.presentation === "screen"
                ? "auto, (max-width: 1215px) 158px, (max-width: 1430px) 13vw, 186px"
                : "auto, (max-width: 1200px) 246px, (max-width: 1500px) 15vw, 246px"}
              alt={feature.alt}
            />
          );
          return (
            <article
              className={`feature-card feature-card-${media.tone}`}
              key={media.id}
              id={`feature-${media.id}`}
              data-feature={media.id}
            >
              <button
                className="feature-card-open"
                type="button"
                aria-haspopup="dialog"
                aria-label={`${openLabel}: ${feature.title}`}
                data-analytics-event="select_content"
                data-analytics-content-type="feature_detail"
                data-analytics-content-id={media.analyticsId}
                data-analytics-locale={locale}
                onClick={() => setSelectedId(media.id)}
              >
                <span className="feature-card-action">
                  <ActionIcon name="details" />
                  <span>{openLabel}</span>
                </span>
              </button>
              <div className="feature-card-top">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p className="card-eyebrow">{feature.eyebrow}</p>
              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>
              <div className="feature-media" data-presentation={media.presentation}>
                <PhoneFrame>{preview}</PhoneFrame>
              </div>
            </article>
          );
        })}
      </section>

      {selectedFeature && selectedMedia ? (
        <ShowcaseDialog
          key={selectedMedia.id}
          closeLabel={closeLabel}
          copy={selectedFeature.copy}
          details={selectedFeature.details}
          image={selectedMedia.image}
          imageAlt={selectedFeature.alt}
          imageSize={{ width: selectedMedia.width, height: selectedMedia.height }}
          kicker={dialogKicker}
          number={selectedIndex + 1}
          onClose={() => setSelectedId((id) => id === selectedMedia.id ? null : id)}
          title={selectedFeature.title}
        />
      ) : null}
    </>
  );
}
