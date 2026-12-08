import Image from "next/image";
import type { CoachGuideCopy } from "../i18n/coach-guide";
import styles from "./CoachMediaDemo.module.css";

type MediaCopy = CoachGuideCopy["media"];
type MediaKey = "forehand" | keyof MediaCopy["clips"];

const clipKeys = ["service", "footwork"] as const;
const gallerySizes = "(max-width: 650px) 90vw, 30vw";

function MediaPhoto({ media, sizes, alt }: { media: MediaKey; sizes: string; alt: string }) {
  return <Image src={`/media/coach-demo-${media}.webp`} width={960} height={720} sizes={sizes} alt={alt} />;
}

function StaticVideoControls() {
  return (
    <div className={styles.playerChrome} aria-hidden="true" data-static-player="">
      <div className={styles.playerRow}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M4 2.5 13 8l-9 5.5z" />
        </svg>
        <span>0:00 / 0:05</span>
        <span className={styles.playerTools}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 6h2.5L8 3.5v9L4.5 10H2zM10.5 6a3 3 0 0 1 0 4m1.8-5.8a5.3 5.3 0 0 1 0 7.6" />
          </svg>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 3H3v3m7-3h3v3M3 10v3h3m4 0h3v-3" />
          </svg>
        </span>
      </div>
      <div className={styles.playerTrack} />
    </div>
  );
}

export function CoachNewsExample({ copy }: { copy: MediaCopy }) {
  return (
    <article data-coach-news-demo className={styles.news} aria-labelledby="coach-news-demo-title">
      <div className={styles.newsCopy}>
        <p className={styles.newsLabel}>{copy.news.label}</p>
        <div className={styles.author}>
          <span className={styles.avatar} aria-hidden="true">MR</span>
          <strong>Mila R.</strong>
        </div>
        <h4 id="coach-news-demo-title">{copy.news.title}</h4>
        <p>{copy.news.copy}</p>
      </div>
      <MediaPhoto media="forehand" sizes="(max-width: 800px) 90vw, 38vw" alt={copy.photo.copy} />
    </article>
  );
}

export function CoachMediaSamples({ copy }: { copy: MediaCopy }) {
  return (
    <section className={styles.samples} aria-labelledby="coach-media-samples-title">
      <h4 id="coach-media-samples-title">{copy.galleryTitle}</h4>
      <div className={styles.sampleGrid}>
        <figure className={styles.sample}>
          <MediaPhoto media="forehand" sizes={gallerySizes} alt={copy.photo.copy} />
          <figcaption>
            <h5>{copy.photo.title}</h5>
          </figcaption>
        </figure>
        {clipKeys.map((key) => (
          <figure className={styles.sample} key={key}>
            <div className={styles.videoStill} data-coach-video-preview={key}>
              <MediaPhoto media={key} sizes={gallerySizes} alt="" />
              <StaticVideoControls />
            </div>
            <figcaption>
              <h5>{copy.clips[key]}</h5>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
