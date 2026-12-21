import { guideLinkProps } from "../guide-links";
import { coachGuideSections } from "../coach-guide-sections";
import { getContent, type Locale } from "../i18n";
import { coachGuide } from "../i18n/coach-guide";
import { CoachEvidence } from "./CoachEvidence";
import { CoachMediaSamples } from "./CoachMediaDemo";
import styles from "./CoachGuide.module.css";

export function CoachGuide({ locale }: { locale: Locale }) {
  const copy = coachGuide[locale];
  const { aria } = getContent(locale);
  return (
    <section id="features" className={styles.guide} aria-labelledby="coach-guide-title">
      <header className={styles.guideHeader}>
        <p className="section-kicker">{copy.navLabel}</p>
        <h2 id="coach-guide-title">{copy.title}</h2>
        <nav className={styles.quickNav} aria-label={copy.navLabel}>
          {coachGuideSections.map((section) => (
            <a href={`#coach-${section}`} key={section}>{copy[section].nav}</a>
          ))}
        </nav>
      </header>

      {coachGuideSections.map((section) => {
        const { nav, title, copy: description } = copy[section];
        const id = `coach-${section}`;
        return (
          <section id={id} key={section} className={styles.chapter} data-chapter={section} aria-labelledby={`${id}-title`}>
            <div className={styles.sectionIntro}>
              <p className="section-kicker">{nav}</p>
              <h3 id={`${id}-title`}>{title}</h3>
              <p className={styles.lead}>{description}</p>
              {section === "availability" && (
                <a
                  className={styles.guideLink}
                  {...guideLinkProps(locale, "coachSchedule", "coach_availability")}
                >
                  {copy.availability.guideLink} <span aria-hidden="true">→</span>
                </a>
              )}
              {section === "statistics" && <p className={styles.pro}>{copy.statistics.access}</p>}
            </div>
            <CoachEvidence section={section} copy={copy.evidence} aria={aria} />
            {section === "media" && <CoachMediaSamples copy={copy.media} />}
          </section>
        );
      })}
    </section>
  );
}
