"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import { coachCaptures, coachEvidenceSections, type CoachCaptureId } from "../coach-evidence";
import type { CoachGuideSection } from "../coach-guide-sections";
import type { SiteContent } from "../i18n";
import type { CoachGuideCopy } from "../i18n/coach-guide";
import { PhoneFrame } from "./PhoneFrame";
import { SlideControls, SlideDialog } from "./ShowcaseDialog";
import styles from "./CoachGuide.module.css";

function Capture({ id, enlarged = false }: { id: CoachCaptureId; enlarged?: boolean }) {
  return (
    <PhoneFrame>
      <Image
        src={coachCaptures[id]}
        width={756}
        height={1644}
        sizes={enlarged ? undefined : "auto, (max-width: 540px) 72vw, 218px"}
        unoptimized={enlarged}
        loading={enlarged ? "eager" : "lazy"}
        alt=""
      />
    </PhoneFrame>
  );
}

function slideOffset(list: HTMLUListElement, index: number) {
  const item = list.children[index] as HTMLLIElement;
  const first = list.children[0] as HTMLLIElement;
  return Math.min(item.offsetLeft - first.offsetLeft, list.scrollWidth - list.clientWidth);
}

export function CoachEvidence({ section, copy, aria }: {
  section: CoachGuideSection;
  copy: CoachGuideCopy["evidence"];
  aria: SiteContent["aria"];
}) {
  const slides = coachEvidenceSections[section].map(id => ({ id, title: copy.captions[id] }));
  const label = copy.titles[section];
  const slider = { aria, label, slides };
  const rail = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);

  function syncPosition() {
    const list = rail.current;
    if (!list) return;
    const distance = (index: number) => Math.abs(slideOffset(list, index) - list.scrollLeft);
    setActive(slides.reduce((nearest, _, i) => distance(i) < distance(nearest) ? i : nearest, 0));
  }

  function selectSlide(index: number, restoreFocus = false) {
    const list = rail.current;
    if (!list) return;
    list.scrollTo({ left: slideOffset(list, index), behavior: restoreFocus ? "instant" : "auto" });
    if (restoreFocus) list.children[index].querySelector("a")?.focus({ preventScroll: true });
  }

  function openPreview(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof HTMLDialogElement === "undefined" || !HTMLDialogElement.prototype.showModal) return;
    event.preventDefault();
    setPreview(index);
  }

  return (
    <div className={styles.evidence}>
      {section === "profile" && (
        <>
          <h4 className={styles.evidenceTitle}>{copy.titles.profile}</h4>
          <p className={styles.evidenceHint}>{copy.note}</p>
        </>
      )}
      <ul className={styles.evidenceRail} aria-label={label} ref={rail} onScroll={syncPosition}>
        {slides.map(({ id, title }, i) => (
          <li key={id} data-coach-capture={id}>
            <a
              href={coachCaptures[id]}
              aria-label={`${copy.open}: ${title}`}
              aria-haspopup="dialog"
              onClick={(event) => openPreview(event, i)}
            >
              <Capture id={id} />
              <span>{title}</span>
            </a>
          </li>
        ))}
      </ul>
      <SlideControls className={styles.railControls} {...slider} activeSlide={active} onSelect={selectSlide} />
      {preview !== null && (
        <SlideDialog
          className={styles.preview}
          {...slider}
          closeLabel={copy.close}
          initialSlide={preview}
          onClose={index => {
            setPreview(null);
            selectSlide(index, true);
          }}
        >
          {(index, titleId) => (
            <>
              <h4 id={titleId}>{slides[index].title}</h4>
              <div className={styles.previewImage} key={index}>
                <Capture id={slides[index].id} enlarged />
              </div>
            </>
          )}
        </SlideDialog>
      )}
    </div>
  );
}
