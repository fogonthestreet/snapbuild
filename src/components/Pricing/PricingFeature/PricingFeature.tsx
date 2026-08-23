import type { ReactNode } from "react";

import styles from "./PricingFeature.module.css";

export default function PricingFeature({ children }: { children: ReactNode }) {
  return <li className={styles.item}><span className={styles.check}>✓</span>{children}</li>;
}
