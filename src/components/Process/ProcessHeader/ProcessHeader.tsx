import cx from "classnames";

import { copy } from "@/content/strings";
import styles from "../Process.module.css";

export default function ProcessHeader() {
  return (
    <div className={cx(styles.ddsStepsHeader)}>
      <h2 className={cx(styles.ddsStepsTitle)}>
        <span className={cx(styles.ddsStepsWide)} data-cms-key="process.title" data-cms-generation-group="process.title">{copy.Process.headline}</span>
        <span className={cx(styles.ddsStepsNarrow)} data-cms-key="process.titleMobile" data-cms-generation-group="process.title">
          {copy.Process.headlineStart}<br />{copy.Process.headlineEnd}
        </span>
      </h2>
      <p className={cx(styles.ddsStepsSubtitle)} data-cms-key="process.subtitle">{copy.Process.description}</p>
    </div>
  );
}






