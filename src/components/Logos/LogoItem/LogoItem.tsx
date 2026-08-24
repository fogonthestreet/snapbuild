import type { CSSProperties } from "react";
import cx from "classnames";
import { assetPath } from "@/lib/assetPath";
import styles from "../Logos.module.css";

export default function LogoItem({ src, variant, index, cmsKey, hidden = false }: { src: string; variant: string; index: number; cmsKey?: string; hidden?: boolean }) {
  return <div className={cx(styles.ddsMarqueeItem, styles[variant])} style={{ "--logo-index": index } as CSSProperties}>
    <img src={assetPath(src)} style={{ display: "block" }} width="100%" height="100%" data-cms-image={cmsKey} data-cms-no-generate={cmsKey ? "" : undefined} alt="" />
  </div>;
}


