import Image from "next/image";
import { coachCaptures, coachEvidenceSections } from "../coach-evidence";
import type { CoachGuideSection } from "../coach-guide-sections";
import type { CoachGuideCopy } from "../i18n/coach-guide";
import { PhoneFrame } from "./PhoneFrame";
import styles from "./CoachGuide.module.css";

export function CoachEvidence({ section, copy }: {
  section: CoachGuideSection;
  copy: CoachGuideCopy["evidence"];
}) {
  const screens = coachEvidenceSections[section];
  const titleId = `coach-${section}-screens`;
  return (
    <aside className={styles.evidence} aria-labelledby={titleId}>
      <h4 id={titleId}>{copy.titles[section]}</h4>
      {section === "profile" && <p className={styles.evidenceHint}>{copy.note}</p>}
      <ul className={styles.evidenceRail}>
        {screens.map((id) => (
          <li key={id} data-coach-capture={id}>
            <a href={coachCaptures[id]} target="_blank" rel="noreferrer" aria-label={`${copy.open}: ${copy.captions[id]}`}>
              <PhoneFrame>
                <Image
                  src={coachCaptures[id]}
                  width={756}
                  height={1644}
                  sizes="(max-width: 430px) 43vw, 228px"
                  unoptimized={section === "media"}
                  alt=""
                />
              </PhoneFrame>
            </a>
            <p>{copy.captions[id]}</p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
