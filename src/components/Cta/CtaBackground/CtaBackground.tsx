import cx from "classnames";
import { assetPath } from "@/lib/assetPath";

import styles from "../Cta.module.css";

export function CtaBackground() {
  return (
    <>
      <div className={cx(styles.ddsLaunchDust)} aria-hidden="true">
        <img className={cx(styles.ddsLaunchDustD)} src={assetPath("/snapbuild/images/cta/c3714c375a04149c.webp")} data-cms-image="cta.launch.dust-d" data-cms-no-generate="" alt="" />
        <img className={cx(styles.ddsLaunchDustT)} src={assetPath("/snapbuild/images/cta/f38670cf14e4b7dd.webp")} data-cms-image="cta.launch.dust-t" data-cms-no-generate="" alt="" />
        <img className={cx(styles.ddsLaunchDustM)} src={assetPath("/snapbuild/images/cta/a4285c4b0717be2b.webp")} data-cms-image="cta.launch.dust-m" data-cms-no-generate="" alt="" />
      </div>
      <div className={cx(styles.ddsLaunchShine)} aria-hidden="true" />
    </>
  );
}






