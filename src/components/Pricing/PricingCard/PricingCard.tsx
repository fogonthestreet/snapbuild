"use client";

import cx from "classnames";

import { copy } from "@/content/strings";
import PricingFeature from "../PricingFeature/PricingFeature";
import styles from "./PricingCard.module.css";

type PricingCardProps = {
  name: string;
  description: string;
  price: string;
  action: string;
  features: readonly string[];
  tariff: "start" | "team" | "enterprise";
  featured?: boolean;
};

export default function PricingCard({
  name,
  description,
  price,
  action,
  features,
  tariff,
  featured,
}: PricingCardProps) {
  return (
    <article className={cx(styles.card, featured && styles.featured)}>
      <div className={styles.intro}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.description}>{description}</p>
      </div>
      <div className={styles.priceRow}>
        <p className={styles.price}>{price}</p>
        {price !== copy.Pricing.enterprise.price && (
          <span className={styles.period}>{copy.Pricing.perMonth}</span>
        )}
      </div>
      <a className={styles.action} href="#contact-form" onClick={() => window.dispatchEvent(new CustomEvent("snapbuild:tariff-selected", { detail: tariff }))}>
        {action}
        <span aria-hidden="true">↗</span>
      </a>
      <div className={styles.divider} />
      <p className={styles.included}>{copy.Pricing.included}</p>
      <ul className={styles.features}>
        {features.map((feature) => (
          <PricingFeature key={feature}>{feature}</PricingFeature>
        ))}
      </ul>
    </article>
  );
}
