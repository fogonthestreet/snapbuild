import type { CSSProperties } from "react";
import cx from "classnames";
import { assetPath } from "@/lib/assetPath";

import styles from "../Process.module.css";

type ProcessCardProps = {
  step: 1 | 2 | 3;
  image: string;
  name: string;
  nameMobile: string;
  description: string;
  descriptionMobile: string;
  responsiveImage?: boolean;
};

export default function ProcessCard({ step, image, name, nameMobile, description, descriptionMobile, responsiveImage = false }: ProcessCardProps) {
  const imageSrc = assetPath(image);
  const media = <img src={imageSrc} className={cx(styles.ddsStepsMedia, styles[`ddsStepsMedia${step}`])} data-cms-image={`process.step${step}.image`} alt="" {...(step === 1 ? { style: { objectFit: "cover" } as CSSProperties } : {})} />;

  return (
    <article className={cx(styles.ddsStepsCard)}>
      {responsiveImage ? <picture className={cx(styles.ddsStepsPicture)}><source media="(max-width: 767px)" srcSet={imageSrc} /><source media="(max-width: 1023px)" srcSet={imageSrc} />{media}</picture> : media}
      <div className={cx(styles.ddsStepsOverlay)}>
        <div className={cx(styles.ddsStepsCopy)}>
          <h3 className={cx(styles.ddsStepsName)}>
            <span className={cx(styles.ddsStepsWide)} data-cms-key={`process.step${step}.name`} data-cms-generation-group={`process.step${step}.name`}>{name}</span>
            <span className={cx(styles.ddsStepsNarrow)} data-cms-key={`process.step${step}.nameMobile`} data-cms-generation-group={`process.step${step}.name`}>{nameMobile}</span>
          </h3>
          <p className={cx(styles.ddsStepsDesc)}>
            <span className={cx(styles.ddsStepsWide)} data-cms-key={`process.step${step}.desc`} data-cms-generation-group={`process.step${step}.desc`}>{description}</span>
            <span className={cx(styles.ddsStepsNarrow)} data-cms-key={`process.step${step}.descMobile`} data-cms-generation-group={`process.step${step}.desc`}>{descriptionMobile}</span>
          </p>
        </div>
      </div>
    </article>
  );
}






