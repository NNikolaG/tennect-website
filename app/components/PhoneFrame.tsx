import type { ReactNode } from "react";
import styles from "./PhoneFrame.module.css";

export function PhoneFrame({ children, className }: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={["phone-frame", styles.frame, className].filter(Boolean).join(" ")} data-phone-model="iphone">
      <span className={styles.sideKeys} aria-hidden="true" />
      <div className={styles.display}>{children}</div>
    </div>
  );
}
