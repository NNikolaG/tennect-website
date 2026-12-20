import Image from "next/image";
import { audiences, getPagePath, type Audience } from "../audience-paths";
import { getContent, type Locale } from "../i18n";
import { audienceContent } from "../i18n/audience-content";
import { heroImageProps } from "../showcase-media";
import { DownloadLink } from "./SiteChrome";
import { PhoneFrame } from "./PhoneFrame";
import styles from "./Audience.module.css";

export function AppScreen({ screen, alt, sizes, preload = false }: {
  screen: "players-search" | "coach-profile";
  alt: string;
  sizes: string;
  preload?: boolean;
}) {
  return (
    <PhoneFrame className={styles.screen}>
      <Image
        src={`/media/tennect-${screen}-v2.webp`}
        width={630}
        height={1370}
        alt={alt}
        sizes={sizes}
        {...(preload && heroImageProps)}
      />
    </PhoneFrame>
  );
}

export function AudienceHero({ locale, page }: { locale: Locale; page: "home" | Audience }) {
  const { home, pages } = audienceContent[locale];
  const role = page === "home" ? null : pages[page];
  const homeLabel = getContent(locale).hero.eyebrow;
  const title = role?.title ?? home.title;
  const hasTitleLines = typeof title !== "string";
  const screenSizes = page === "home"
    ? "(max-width: 520px) 38vw, (max-width: 800px) 200px, (max-width: 1240px) 18vw, 227px"
    : "(max-width: 560px) 43vw, (max-width: 800px) 246px, 260px";

  return (
    <section className={styles.hero} data-audience={page} data-title-layout={hasTitleLines ? "lines" : undefined} aria-labelledby="hero-title">
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}><span aria-hidden="true" />{role?.label ?? homeLabel}</p>
        <h1 id="hero-title" className={hasTitleLines ? styles.heroTitleLines : undefined}>
          {hasTitleLines
            ? title.map((line, index) => <span key={line}>{line + (index < title.length - 1 ? " " : "")}</span>)
            : title}
        </h1>
        <p className={styles.lead}>{role?.lead ?? home.lead}</p>
        {role ? (
          <div className={styles.heroActions}>
            <DownloadLink className="button button-lime" locale={locale} placement={`${page}_hero`}>
              {role.cta.button}
            </DownloadLink>
            <a className={styles.textLink} href="#features">{role.explore}</a>
          </div>
        ) : (
          <div className={styles.roleLinks} id="features">
            {audiences.map((audience) => (
              <a
                href={getPagePath(locale, audience)}
                className={styles.roleLink}
                data-role={audience}
                data-analytics-event="select_content"
                data-analytics-content-type="audience"
                data-analytics-content-id={audience}
                data-analytics-placement="home_hero"
                data-analytics-locale={locale}
                key={audience}
              >
                <strong>{pages[audience].label}</strong>
                <span>{pages[audience].invitation}</span>
              </a>
            ))}
          </div>
        )}
      </div>
      <div className={styles.heroArt}>
        <div className={styles.court} aria-hidden="true" />
        {page !== "coaches" && (
          <AppScreen
            screen="players-search"
            alt={pages.players.previewAlt}
            sizes={screenSizes}
            preload
          />
        )}
        {page !== "players" && (
          <AppScreen
            screen="coach-profile"
            alt={pages.coaches.previewAlt}
            sizes={screenSizes}
            preload={page === "coaches"}
          />
        )}
      </div>
    </section>
  );
}
