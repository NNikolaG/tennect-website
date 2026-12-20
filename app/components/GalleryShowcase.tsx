"use client";

import Image from "next/image";
import { useState } from "react";
import { galleryShowcase, type GalleryItemId } from "../gallery-showcase";
import type { Locale, SiteContent } from "../i18n";
import { PhoneFrame } from "./PhoneFrame";
import { ShowcaseDialog } from "./ShowcaseDialog";

const availabilityWalkthroughImage = "/media/tennect-edit-availability.png";
const privacySettingsImage = "/media/tennect-privacy-settings.png";

type GalleryShowcaseProps = {
  closeLabel: string;
  gallery: SiteContent["gallery"];
  locale: Locale;
  nextSlideLabel: string;
  previousSlideLabel: string;
  slideLabel: string;
  slideOfLabel: string;
};

export function GalleryShowcase({
  closeLabel,
  gallery,
  locale,
  nextSlideLabel,
  previousSlideLabel,
  slideLabel,
  slideOfLabel,
}: GalleryShowcaseProps) {
  const [selectedId, setSelectedId] = useState<GalleryItemId | null>(null);
  const selectedIndex = galleryShowcase.findIndex(({ id }) => id === selectedId);
  const selectedMedia = galleryShowcase[selectedIndex];
  const selectedItem = selectedMedia && gallery.items[selectedMedia.id];

  return (
    <section className="app-gallery" id="inside-the-app">
      <div className="gallery-heading">
        <div>
          <p className="section-kicker">{gallery.kicker}</p>
          <h2>{gallery.title}</h2>
        </div>
        <p>{gallery.swipe}</p>
      </div>
      <div className="gallery-track">
        {galleryShowcase.map((media, index) => {
          const item = gallery.items[media.id];
          return (
            <figure className="gallery-item" data-gallery-item={media.id} key={media.id}>
              <button
                className="gallery-item-open"
                type="button"
                aria-haspopup="dialog"
                aria-label={`${item.action}: ${item.label}`}
                data-analytics-event="select_content"
                data-analytics-content-type="gallery_detail"
                data-analytics-content-id={media.analyticsId}
                data-analytics-locale={locale}
                onClick={() => setSelectedId(media.id)}
              />
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div className="gallery-phone">
                <PhoneFrame>
                  <Image
                    src={media.image}
                    width={media.width}
                    height={media.height}
                    sizes="auto, (max-width: 430px) 54vw, 223px"
                    alt={item.alt}
                  />
                </PhoneFrame>
              </div>
              <figcaption>
                <span className="gallery-item-title">{item.label}</span>
                <p className="gallery-description">{item.copy}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {selectedItem && selectedMedia ? (
        <ShowcaseDialog
          key={selectedMedia.id}
          closeLabel={closeLabel}
          copy={selectedItem.copy}
          details={selectedItem.details}
          image={selectedMedia.image}
          imageAlt={selectedItem.alt}
          imageSize={{ width: selectedMedia.width, height: selectedMedia.height }}
          kicker={gallery.kicker}
          number={selectedIndex + 1}
          nextSlideLabel={nextSlideLabel}
          onClose={() => setSelectedId((id) => id === selectedMedia.id ? null : id)}
          previousSlideLabel={previousSlideLabel}
          slideLabel={slideLabel}
          slideOfLabel={slideOfLabel}
          walkthrough={
            selectedItem.walkthrough
              ? {
                  slides: [
                    {
                      alt: selectedItem.walkthrough.alt,
                      details: selectedItem.walkthrough.details,
                      image: availabilityWalkthroughImage,
                      title: selectedItem.walkthrough.title,
                    },
                    {
                      ...selectedItem.walkthrough.privacy,
                      image: privacySettingsImage,
                    },
                  ],
                }
              : undefined
          }
          title={selectedItem.label}
        />
      ) : null}
    </section>
  );
}
