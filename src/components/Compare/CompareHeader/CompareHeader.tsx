import { copy } from "@/content/strings";
import styles from "../Compare.module.css";

export function CompareHeader() {
  return <header className={styles.ddsBenefitHeader}>
    <h2 className={styles.ddsBenefitTitle} data-cms-key="compare.title">{copy.Compare.headline}</h2>
    <p className={styles.ddsBenefitSubtitle} data-cms-key="compare.subtitle">{copy.Compare.description}</p>
  </header>;
}






