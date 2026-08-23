import type { CSSProperties } from "react";
import cx from "classnames";
import revealStyles from "../ScrollReveal/ScrollReveal.module.css";
import styles from "./Compare.module.css";
import { CompareHeader } from "./CompareHeader";
import { CompareTable } from "./CompareTable";

export default function Compare() {
  return <section className={cx(styles.compare, styles.ddsCompare, styles.ddsBenefit, revealStyles.reveal)} data-scroll-reveal="" data-cms-section="compare.benefit" data-section-id="019f8703-47cb-76a5-a38e-b7781e1d2734" data-template-id="23fe54bb-2b2b-4d84-bc1b-cd8d93a127ea" data-section-type="compare" data-section-name="Р РЋРЎР‚Р В°Р Р†Р Р…Р ВµР Р…Р С‘Р Вµ РІР‚вЂќ Р СџРЎР‚Р ВµР С‘Р СРЎС“РЎвЂ°Р ВµРЎРѓРЎвЂљР Р†Р В°" id="compare" style={{ "--dds-benefit-cols": 6 } as CSSProperties}>
    <CompareHeader />
    <div className={styles.ddsBenefitScroll}><CompareTable /></div>
  </section>;
}


