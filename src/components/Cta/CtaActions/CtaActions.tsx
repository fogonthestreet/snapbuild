import type { CSSProperties } from "react";
import cx from "classnames";

import { copy } from "@/content/strings";
import styles from "../Cta.module.css";

export function CtaActions() {
  return (
    <div className={cx(styles.ddsLaunchActions)}>
      <a className={cx(styles.ddsLaunchBtn)} data-cms-link-original-tag="div" data-cms-node="div:1/div:1/a:0" data-cms-link="div:1-div:1-a:0" href="https://builder.snapbuild.ru/page/019f7fde-d606-7e57-beda-3b163e5f28f3/019f7fde-df04-7ed1-b554-24792c0e689c" data-cms-link-preserved-style-props="display,text-decoration,color" style={{ display: "flex", textDecoration: "none", color: "inherit" } as CSSProperties} target="_blank" rel="noopener noreferrer">
        <span className={cx(styles.ddsLaunchBtnText)} data-cms-key="cta.launch.button1">{copy.Cta.button}</span>
      </a>
    </div>
  );
}






