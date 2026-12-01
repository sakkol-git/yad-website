/*
 * From Uiverse.io by SouravBandyopadhyay - https://uiverse.io/SouravBandyopadhyay/rude-sloth-38
 * MIT License, Copyright (c) SouravBandyopadhyay (Sourav Bandyopadhyay)
 */
import styles from "./HourglassLoader.module.css";

/** Decorative flipping hourglass in YAD colours. Pair it with a visible loading message. */
export function HourglassLoader() {
  return (
    <div className={styles.background} aria-hidden="true">
      <div className={styles.hourglass}>
        <div className={styles.curves} />
        <div className={styles.glassTop} />
        <div className={styles.sand} />
        <div className={styles.sandStream} />
        <div className={styles.glass} />
      </div>
    </div>
  );
}
