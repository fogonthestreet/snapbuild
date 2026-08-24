import cx from "classnames";
import { assetPath } from "@/lib/assetPath";

import styles from "./HeroMedia.module.css";

type HeroMediaProps = {
  motionReady: boolean;
};

export default function HeroMedia({ motionReady }: HeroMediaProps) {
  return (
    <div className={cx(styles.media, motionReady ? styles.motionReady : styles.motionPending)}>
      <img
        alt=""
        className={styles.shot}
        data-cms-image="hero.app-screenshot"
        data-cms-no-generate=""
        src={assetPath("/snapbuild/images/hero/hero-snapbuild-2026-08-07-v2.webp")}
        width={2632}
        height={1386}
      />
    </div>
  );
}
