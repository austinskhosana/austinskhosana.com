import type { ReactNode } from "react";
import styles from "./SelectedText.module.css";

export function SelectedText({ children }: { children: ReactNode }) {
  return (
    <mark className={styles.selectedText}>
      <span className={styles.marker} aria-hidden="true" />
      <span
        className={`${styles.handle} ${styles.startHandle}`}
        aria-hidden="true"
      />
      <span className={styles.text}>{children}</span>
      <span className={styles.endTraveler} aria-hidden="true">
        <span className={`${styles.handle} ${styles.endHandle}`} />
      </span>
    </mark>
  );
}
