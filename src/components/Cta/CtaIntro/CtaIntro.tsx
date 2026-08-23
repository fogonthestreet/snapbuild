import cx from "classnames";

import { copy } from "@/content/strings";
import styles from "../Cta.module.css";

export function CtaIntro() {
  return (
    <div className={cx(styles.ddsLaunchIntro)}>
      <h2 className={cx(styles.ddsLaunchTitle)} data-cms-key="cta.launch.title">
        <span className={cx(styles.ddsLaunchTitleDesktop)}>
          {copy.Cta.title}
          <br />
          {copy.Cta.titleAccent}
        </span>
        <span className={cx(styles.ddsLaunchTitleResponsive)}>{copy.Cta.titleFull}</span>
      </h2>
      <p className={cx(styles.ddsLaunchSubtitle)} data-cms-key="cta.launch.subtitle">{copy.Cta.description}</p>
    </div>
  );
}






