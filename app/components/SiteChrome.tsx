import Image from "next/image";
import type { ReactNode } from "react";
import { audiences, getPagePath, type SitePage } from "../audience-paths";
import { smartDownloadUrl } from "../download-links";
import { getContent, locales, type Locale } from "../i18n";
import { audienceContent } from "../i18n/audience-content";
import { tennisGuidesContent } from "../i18n/tennis-guides";
import { getPrivacyPolicyUrl } from "../legal-links";
import { showCommunityMap } from "../site-visibility";
import { guideTopics, isGuideId } from "../tennis-guides";
import { ActionIcon } from "./ActionIcon";
import styles from "./Audience.module.css";

const legalBase =
  "https://whwhvvfbxaoeezbtqhga.supabase.co/storage/v1/object/public/legal";

export function DownloadLink({
  children, locale, placement, className, badge = false,
}: {
  children: string;
  locale: Locale;
  placement: string;
  className: string;
  badge?: boolean;
}) {
  return (
    <a
      className={className}
      href={smartDownloadUrl}
      target="_blank"
      rel="noreferrer"
      data-analytics-event="app_download_click"
      data-analytics-placement={placement}
      data-analytics-locale={locale}
      data-analytics-store="smart_link"
    >
      <span>{children}</span>
      <ActionIcon badge={badge} name="download" />
    </a>
  );
}

function Brand({ href, label, footer = false }: {
  href: string; label: string; footer?: boolean;
}) {
  return (
    <a className={footer ? "brand brand-footer" : "brand"} href={href} aria-label={label}>
      <Image src="/media/tennect-icon.png" width={44} height={44} alt="" />
      <span>Tennect</span>
    </a>
  );
}

export function SiteChrome({ children, locale, page }: {
  children: ReactNode;
  locale: Locale;
  page: SitePage;
}) {
  const content = getContent(locale);
  const audience = audienceContent[locale];
  const home = getPagePath(locale);
  const sectionLinks = (
    <>
      {audiences.map((role) => (
        <a href={getPagePath(locale, role)} aria-current={page === role ? "page" : undefined} key={role}>
          {audience.pages[role].label}
        </a>
      ))}
      <a href={getPagePath(locale, "guides")}
        aria-current={page === "guides" ? "page" : isGuideId(page) ? "location" : undefined}>
        {tennisGuidesContent[locale].library.nav}
      </a>
    </>
  );
  const homeSectionLinks = [
    ...(showCommunityMap ? [["community", audience.home.community]] : []),
    ["about", audience.home.about.label],
  ].map(([id, label]) => (
    <a href={`${page === "home" ? "" : home}#${id}`} key={id}>
      {label}
    </a>
  ));

  return (
    <div lang={content.htmlLang}>
      <a href="#top" className={styles.skip}>{audience.skip}</a>
      <header className={`site-header ${styles.header}`}>
        <Brand href={home} label={content.aria.home} />
        <nav className="desktop-nav" aria-label={content.aria.primaryNav}>
          {sectionLinks}
          {homeSectionLinks}
        </nav>
        <div className="header-tools">
          <details className="language-switcher" name="site-menu">
            <summary aria-label={content.aria.selectLanguage}>
              <span>{content.localeLabel}</span>
              <b aria-hidden="true" />
            </summary>
            <div>
              {locales.map((item) => (
                <a
                  href={getPagePath(item, page)}
                  hrefLang={getContent(item).htmlLang}
                  aria-current={item === locale ? "page" : undefined}
                  key={item}
                >
                  <span>{item.toUpperCase()}</span>
                  {content.languageNames[item]}
                </a>
              ))}
            </div>
          </details>
          <div className="header-downloads">
            <DownloadLink className="header-cta" locale={locale} placement="header" badge>
              {content.nav.download}
            </DownloadLink>
          </div>
          <details className="mobile-menu" name="site-menu">
            <summary aria-label={content.aria.openNav}>{content.nav.menu}</summary>
            <nav aria-label={content.aria.mobileNav}>
              {sectionLinks}
              {homeSectionLinks}
            </nav>
          </details>
        </div>
      </header>

      <main
        id="top"
        data-analytics-page={page}
        data-analytics-audience={isGuideId(page) ? guideTopics[page].audience : page}
      >
        {children}
      </main>

      <footer className={styles.footer}>
        <Brand href={home} label={content.aria.home} footer />
        <p>{content.footer.tagline}</p>
        <nav aria-label={content.aria.legalNav}>
          <a href="mailto:tennect@outlook.com">{content.footer.contact}</a>
          <a href={getPrivacyPolicyUrl(locale)} target="_blank" rel="noreferrer">
            {content.footer.privacy}
          </a>
          <a
            href={`${legalBase}/terms-of-use/terms-of-use-${content.htmlLang}.html`}
            target="_blank"
            rel="noreferrer"
          >
            {content.footer.terms}
          </a>
        </nav>
        <p className="footer-copyright">© 2026 Tennect</p>
        <p className="apple-credit">
          Apple and the Apple logo are trademarks of Apple Inc., registered in
          the U.S. and other countries and regions. App Store is a service mark
          of Apple Inc.
        </p>
      </footer>
    </div>
  );
}
