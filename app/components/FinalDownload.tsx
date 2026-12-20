import Image from "next/image";
import { appStoreUrl, googlePlayUrl } from "../download-links";
import { getContent, type Locale } from "../i18n";
import { DownloadLink } from "./SiteChrome";
import styles from "./Audience.module.css";

export function FinalDownload({ locale, copy, showStores = false }: {
  locale: Locale;
  copy: ReturnType<typeof getContent>["finalCta"];
  showStores?: boolean;
}) {
  const { hero } = getContent(locale);
  const stores = [
    { id: "app_store", href: appStoreUrl, alt: hero.appStoreBadgeAlt, width: 120, height: 40,
      image: `/media/app-store-badge-${locale === "ru" ? "ru" : "en"}.svg`, className: "app-store-link" },
    { id: "google_play", href: googlePlayUrl, alt: hero.googlePlayBadgeAlt, width: 646, height: 250,
      image: `/media/google-play-badge-${locale}.png`, className: "google-play-link" },
  ];

  return (
    <section className="final-cta" id="download">
      <Image
        className="final-ball"
        src="/media/tennis-ball-illustrated.png"
        width={1254}
        height={1254}
        sizes="(max-width: 1280px) 128px, (max-width: 1500px) 10vw, 150px"
        fetchPriority="low"
        alt=""
      />
      <p className="eyebrow">{copy.kicker}</p>
      <h2>{copy.title}</h2>
      <p>{copy.copy}</p>
      <DownloadLink className="button button-dark" locale={locale} placement="final_cta">
        {copy.button}
      </DownloadLink>
      {showStores && (
        <div className={styles.storeLinks}>
          {stores.map((store) => (
            <a
              className={`store-badge-link ${store.className}`}
              href={store.href}
              target="_blank"
              rel="noreferrer"
              data-analytics-event="app_download_click"
              data-analytics-placement="final_cta"
              data-analytics-locale={locale}
              data-analytics-store={store.id}
              key={store.id}
            >
              <Image
                src={store.image}
                width={store.width}
                height={store.height}
                alt={store.alt}
                sizes={store.id === "google_play" ? "(max-width: 430px) 149px, 176px" : undefined}
                fetchPriority="low"
              />
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
