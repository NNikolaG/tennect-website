import type { AudienceContent } from "../i18n/audience-content";
import styles from "./AboutTennect.module.css";

export function AboutTennect({ copy }: { copy: AudienceContent["home"]["about"] }) {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div>
        <p className="section-kicker">{copy.label}</p>
        <h2 id="about-title">{copy.title}</h2>
      </div>
      <div className={styles.mission}>
        <h3>{copy.mission}</h3>
        <p>{copy.copy}</p>
      </div>
    </section>
  );
}
