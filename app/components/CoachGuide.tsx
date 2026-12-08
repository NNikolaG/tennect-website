import { coachGuideSections } from "../coach-guide-sections";
import type { Locale } from "../i18n";
import { coachGuide } from "../i18n/coach-guide";
import { CoachEvidence } from "./CoachEvidence";
import { CoachMediaSamples, CoachNewsExample } from "./CoachMediaDemo";
import styles from "./CoachGuide.module.css";

function SectionIntro({ title, copy, nav, id }: {
  title: string;
  copy: string;
  nav: string;
  id: string;
}) {
  return (
    <div className={styles.sectionIntro}>
      <p className="section-kicker">{nav}</p>
      <h3 id={id}>{title}</h3>
      <p className={styles.lead}>{copy}</p>
    </div>
  );
}

function Notes({ items }: { items: readonly { title: string; copy: string }[] }) {
  return (
    <dl className={styles.notes}>
      {items.map(({ title, copy }) => (
        <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>
      ))}
    </dl>
  );
}

export function CoachGuide({ locale }: { locale: Locale }) {
  const copy = coachGuide[locale];
  return (
    <section id="features" className={styles.guide} aria-labelledby="coach-guide-title">
      <header className={styles.guideHeader}>
        <p className="section-kicker">{copy.navLabel}</p>
        <h2 id="coach-guide-title">{copy.title}</h2>
        <p className={styles.lead}>{copy.intro}</p>
        <nav className={styles.quickNav} aria-label={copy.navLabel}>
          {coachGuideSections.map((section) => <a href={`#coach-${section}`} key={section}>{copy[section].nav}</a>)}
        </nav>
      </header>

      <section id="coach-profile" className={styles.chapter} aria-labelledby="coach-profile-title">
        <div>
          <SectionIntro {...copy.profile} id="coach-profile-title" />
          <Notes items={copy.profile.fields} />
        </div>
        <CoachEvidence section="profile" copy={copy.evidence} />
      </section>

      <section id="coach-availability" className={`${styles.chapter} ${styles.availability}`} aria-labelledby="coach-availability-title">
        <div>
          <SectionIntro {...copy.availability} id="coach-availability-title" />
          <ol className={styles.instructions}>
            {copy.availability.steps.map((item, index) => (
              <li key={item.title}>
                <span aria-hidden="true">{index + 1}</span>
                <div><h4>{item.title}</h4><p>{item.copy}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <CoachEvidence section="availability" copy={copy.evidence} />
      </section>

      <section id="coach-bookings" className={styles.chapter} aria-labelledby="coach-bookings-title">
        <div>
          <SectionIntro {...copy.bookings} id="coach-bookings-title" />
          <div className={styles.bookingFlows}>
            {copy.bookings.scenarios.map((item) => (
              <article className={styles.flow} key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
        <CoachEvidence section="bookings" copy={copy.evidence} />
      </section>

      <section id="coach-statistics" className={`${styles.chapter} ${styles.stats}`} aria-labelledby="coach-statistics-title">
        <div>
          <SectionIntro {...copy.statistics} id="coach-statistics-title" />
          <p className={styles.pro}>{copy.statistics.access}</p>
          <Notes items={copy.statistics.details} />
        </div>
        <CoachEvidence section="statistics" copy={copy.evidence} />
      </section>

      <section id="coach-media" className={`${styles.chapter} ${styles.media}`} aria-labelledby="coach-media-title">
        <div className={styles.mediaIntro}>
          <SectionIntro {...copy.media} id="coach-media-title" />
          <CoachEvidence section="media" copy={copy.evidence} />
          <CoachNewsExample copy={copy.media} />
        </div>
        <CoachMediaSamples copy={copy.media} />
      </section>
    </section>
  );
}
