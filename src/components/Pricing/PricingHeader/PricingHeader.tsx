import { copy } from "@/content/strings";
import styles from "./PricingHeader.module.css";

export default function PricingHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <h2 className={styles.title}>{copy.Pricing.title}</h2>
        <p className={styles.description}>{copy.Pricing.description}</p>
      </div>
    </header>
  );
}
