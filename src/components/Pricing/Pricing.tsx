import cx from "classnames";

import { copy } from "@/content/strings";
import revealStyles from "../ScrollReveal/ScrollReveal.module.css";
import PricingCard from "./PricingCard/PricingCard";
import PricingHeader from "./PricingHeader/PricingHeader";
import styles from "./Pricing.module.css";

const plans = [
  { ...copy.Pricing.start, id: "start" },
  { ...copy.Pricing.team, id: "team", featured: true },
  { ...copy.Pricing.enterprise, id: "enterprise" },
] as const;

export default function Pricing() {
  return (
    <section
      className={cx(styles.section, revealStyles.reveal)}
      data-cms-section="pricing"
      data-scroll-reveal=""
      id="pricing"
    >
      <PricingHeader />
      <div className={styles.plans}>
        {plans.map(({ id, ...plan }) => <PricingCard key={id} tariff={id} {...plan} />)}
      </div>
      <p className={styles.note}>{copy.Pricing.note}</p>
    </section>
  );
}
