import Image from "next/image";
import { audiences, getPagePath, type Audience } from "../audience-paths";
import { getContent, type Locale } from "../i18n";
import { audienceContent } from "../i18n/audience-content";
import { coachAsPlayer, coachProfileScreen, heroImageProps, phoneScreen, playerAvailabilityScreen, searchScreen } from "../showcase-media";
import { DownloadLink } from "./SiteChrome";
import { GoogleAnalytics } from "./GoogleAnalytics";
import { PhoneFrame } from "./PhoneFrame";
import styles from "./Audience.module.css";

const screens = {
  players: phoneScreen("/media/tennect-match-post-v2-ios.webp"),
  training: playerAvailabilityScreen,
  coaches: coachProfileScreen,
};

function AppScreen({ screen, alt, sizes, preload = false }: {
  screen: ReturnType<typeof phoneScreen>;
  alt: string;
  sizes: string;
  preload?: boolean;
}) {
  return (
    <PhoneFrame className={styles.screen}>
      <Image
        src={screen.image}
        width={screen.width}
        height={screen.height}
        alt={alt}
        sizes={sizes}
        {...(preload && heroImageProps)}
      />
    </PhoneFrame>
  );
}

export function AudienceHero({ locale, page }: { locale: Locale; page: "home" | Audience }) {
  const { home, pages, playerSearchAlt } = audienceContent[locale];
  const role = page === "home" ? null : pages[page];
  const { htmlLang, hero: { eyebrow: homeLabel }, nav: { download } } = getContent(locale);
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
            <DownloadLink className={`button ${page === "training" ? "button-dark" : "button-lime"}`} locale={locale} placement={`${page}_hero`}>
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
                <strong>{pages[audience].choice}</strong>
                <span>{pages[audience].invitation}</span>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </a>
            ))}
            <DownloadLink className={`button ${styles.mobileDownload}`} locale={locale} placement="home_hero">
              {download}
            </DownloadLink>
          </div>
        )}
      </div>
      <GoogleAnalytics lang={htmlLang} />
      <div className={styles.heroArt}>
        <div className={styles.court} aria-hidden="true" />
        {page === "home" ? (
          <>
            <AppScreen screen={searchScreen("players")} alt={playerSearchAlt} sizes={screenSizes} preload />
            <AppScreen screen={coachAsPlayer.overview} alt={pages.coaches.previewAlt} sizes={screenSizes} />
          </>
        ) : (
          <AppScreen screen={screens[page]} alt={pages[page].previewAlt} sizes={screenSizes} preload />
        )}
      </div>
    </section>
  );
}
