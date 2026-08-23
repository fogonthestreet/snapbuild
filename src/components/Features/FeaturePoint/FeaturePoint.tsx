import type { ReactNode } from "react";

import cx from "classnames";
import styles from "../Features.module.css";

export type FeaturePointProps = {
  image: string;
  imageCmsKey: string;
  titleCmsKey: string;
  descCmsKey: string;
  title: string;
  description: string;
  icon: ReactNode;
};

export function FeaturePoint({ image, imageCmsKey, titleCmsKey, descCmsKey, title, description, icon }: FeaturePointProps) {
  return (
    <article className={cx(styles.ddsWhySafePoint)}>
      <picture className={cx(styles.ddsWhySafeImage)}>
        <source media="(max-width: 767px)" srcSet={image} />
        <img src={image} alt="" data-cms-image={imageCmsKey} aria-hidden="true" />
      </picture>
      <div className={cx(styles.ddsWhySafeCard)}>
        <span className={cx(styles.ddsWhySafeTile)} data-cms-image={imageCmsKey} data-cms-no-generate="" aria-hidden="true">
          {icon}
        </span>
      </div>
      <div className={cx(styles.ddsWhySafePointText)}>
        <h3 className={cx(styles.ddsWhySafePointTitle)} data-cms-key={titleCmsKey}>{title}</h3>
        <p className={cx(styles.ddsWhySafePointDesc)} data-cms-key={descCmsKey}>{description}</p>
      </div>
    </article>
  );
}






