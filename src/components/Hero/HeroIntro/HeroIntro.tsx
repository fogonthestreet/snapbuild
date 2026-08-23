import cx from "classnames";

import { copy } from "@/content/strings";
import styles from "./HeroIntro.module.css";

type HeroIntroProps = {
  motionReady: boolean;
};

export default function HeroIntro({ motionReady }: HeroIntroProps) {
  return (
    <div className={styles.intro}>
      <div
        className={cx(
          styles.heading,
          motionReady ? styles.headingMotionReady : styles.headingMotionPending,
        )}
      >
        <h1 className={styles.title} data-cms-key="hero.title">
          {copy.Hero.headline}
        </h1>
        <p className={styles.subtitle} data-cms-key="hero.subtitle">
          {copy.Hero.description}
        </p>
      </div>
      <a
        className={cx(
          styles.cta,
          motionReady ? styles.ctaMotionReady : styles.ctaMotionPending,
        )}
        data-cms-link="div:0-div:0-div:0-a:1"
        data-cms-link-original-tag="div"
        data-cms-link-preserved-style-props="display,text-decoration,color"
        data-cms-node="div:0/div:0/div:0/a:1"
        data-node-id="2804:15411"
        href="https://builder.snapbuild.ru/page/019f7fde-d606-7e57-beda-3b163e5f28f3/019f7fde-df04-7ed1-b554-24792c0e689c"
        rel="noopener noreferrer"
        style={{ display: "flex", textDecoration: "none", color: "inherit" }}
        target="_blank"
      >
        <span className={styles.ctaText} data-cms-key="hero.cta">
          {copy.Hero.cta}
        </span>
      </a>
    </div>
  );
}
