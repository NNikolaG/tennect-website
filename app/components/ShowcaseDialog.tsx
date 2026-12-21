"use client";

import Image from "next/image";
import {
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type TouchEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type { FeatureSlide, Locale, SiteContent } from "../i18n/types";
import { ActionIcon } from "./ActionIcon";
import { PhoneFrame } from "./PhoneFrame";

type Slide = FeatureSlide & { image: string; width: number; height: number };

type DialogProps = {
  aria: Pick<SiteContent["aria"], "closeFeature" | "previousSlide" | "nextSlide" | "slide" | "slideOf">;
  kicker: string;
  slides: readonly [Slide, ...Slide[]];
};

type ShowcaseDialogProps = DialogProps & {
  analyticsId: string;
  locale: Locale;
  openLabel: string;
};

export function ShowcaseDialog({ analyticsId, locale, openLabel, ...dialog }: ShowcaseDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="feature-card-open"
        type="button"
        aria-haspopup="dialog"
        aria-label={`${openLabel}: ${dialog.slides[0].title}`}
        data-analytics-event="select_content"
        data-analytics-content-type="feature_detail"
        data-analytics-content-id={analyticsId}
        data-analytics-locale={locale}
        onClick={() => setOpen(true)}
      >
        <span className="feature-card-action">
          <ActionIcon name="details" />
          <span>{openLabel}</span>
        </span>
      </button>
      {open ? <FeatureDetails {...dialog} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

type SliderProps = {
  aria: DialogProps["aria"];
  label: string;
  slides: readonly { title: string }[];
  className?: string;
};

export function SlideControls({ aria, label, slides, className, activeSlide, onSelect }: SliderProps & {
  activeSlide: number;
  onSelect: (index: number) => void;
}) {
  return (
    <nav className={`showcase-dialog-slider-nav ${className ?? ""}`} aria-label={label}>
      <button
        type="button"
        aria-label={aria.previousSlide}
        disabled={activeSlide === 0}
        onClick={() => onSelect(activeSlide - 1)}
      >
        <span aria-hidden="true">←</span>
      </button>
      <span
        role="status"
        aria-live="polite"
        aria-atomic="true"
        aria-label={`${aria.slide} ${activeSlide + 1} ${aria.slideOf} ${slides.length}: ${slides[activeSlide].title}`}
      >
        {activeSlide + 1} / {slides.length}
      </span>
      <button
        type="button"
        aria-label={aria.nextSlide}
        disabled={activeSlide === slides.length - 1}
        onClick={() => onSelect(activeSlide + 1)}
      >
        <span aria-hidden="true">→</span>
      </button>
    </nav>
  );
}

export function SlideDialog({
  aria, label, slides, initialSlide = 0, className, closeLabel = aria.closeFeature, onClose, children,
}: SliderProps & {
  closeLabel?: string;
  initialSlide?: number;
  onClose: (index: number) => void;
  children: (index: number, titleId: string) => ReactNode;
}) {
  const [activeSlide, setActiveSlide] = useState(initialSlide);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<Pick<Touch, "clientX" | "clientY"> | null>(null);
  const titleId = useId();
  const walkthrough = slides.length > 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  function closeDialog() {
    dialogRef.current?.close();
  }

  function selectSlide(index: number) {
    setActiveSlide(Math.max(0, Math.min(index, slides.length - 1)));
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) closeDialog();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (!walkthrough) return;
    if (event.key === "ArrowLeft") selectSlide(activeSlide - 1);
    if (event.key === "ArrowRight") selectSlide(activeSlide + 1);
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStart.current = event.touches.length === 1 ? event.touches[0] : null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    const end = event.changedTouches[0];
    touchStart.current = null;
    if (!walkthrough || !start || !end) return;
    const distance = end.clientX - start.clientX;
    if (Math.abs(distance) < 45 || Math.abs(distance) <= Math.abs(end.clientY - start.clientY)) return;
    selectSlide(activeSlide + (distance < 0 ? 1 : -1));
  }

  return (
    <dialog
      className={`showcase-dialog ${className ?? (walkthrough ? "showcase-dialog-with-walkthrough" : "")}`}
      ref={dialogRef}
      aria-labelledby={titleId}
      onClick={handleBackdropClick}
      onClose={() => onClose(activeSlide)}
      onKeyDown={handleKeyDown}
    >
      <div
        className="showcase-dialog-panel"
        onTouchEnd={handleTouchEnd}
        onTouchStart={handleTouchStart}
      >
        <button
          className="showcase-dialog-close"
          type="button"
          aria-label={closeLabel}
          onClick={closeDialog}
        >
          <span aria-hidden="true">×</span>
        </button>
        {walkthrough ? (
          <SlideControls aria={aria} label={label} slides={slides} activeSlide={activeSlide} onSelect={selectSlide} />
        ) : null}
        {children(activeSlide, titleId)}
      </div>
    </dialog>
  );
}

function FeatureDetails({ aria, kicker, slides, onClose }: DialogProps & { onClose: () => void }) {
  return (
    <SlideDialog aria={aria} label={slides[0].title} slides={slides} onClose={onClose}>
      {(activeSlide, titleId) => {
        const current = slides[activeSlide];
        const walkthrough = slides.length > 1;
        return (
          <div className="showcase-dialog-slide" key={activeSlide}>
            <div className="showcase-dialog-copy">
              <p className="section-kicker">{kicker}</p>
              <h2 className={walkthrough ? "showcase-dialog-walkthrough-title" : undefined} id={titleId}>
                {current.title}
              </h2>
              {current.options ? (
                <div className="showcase-dialog-options" role="list">
                  {current.options.map((option) => (
                    <span key={option} role="listitem">
                      {option}
                    </span>
                  ))}
                </div>
              ) : null}
              <ul>
                {current.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
            <div className="showcase-dialog-phone">
              <PhoneFrame>
                <Image
                  src={current.image}
                  width={current.width}
                  height={current.height}
                  alt={current.alt}
                  sizes="(max-width: 800px) 70vw, 242px"
                  loading="eager"
                />
              </PhoneFrame>
            </div>
          </div>
        );
      }}
    </SlideDialog>
  );
}
