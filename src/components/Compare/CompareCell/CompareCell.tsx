import type { ReactNode } from "react";
import cx from "classnames";
import { assetPath } from "@/lib/assetPath";
import styles from "../Compare.module.css";

type Props = { children?: ReactNode; cmsKey?: string; label?: boolean; narrow?: boolean; check?: boolean };

export function CompareCell({ children, cmsKey, label, narrow, check }: Props) {
  return <div className={cx(styles.sdsCompareCell, label && styles.sdsCompareCellLabel, narrow && styles.sdsCompareCellNarrow)}>
    {check && <span className={styles.sdsCheck}><img src={assetPath("/snapbuild/images/compare/a4ce0581ce7807b6.svg")} alt="" width="100%" height="100%" /></span>}
    <span className={cmsKey === "compare.head.brand" ? styles.sdsCompareBrandname : undefined} data-cms-key={cmsKey}>{children}</span>
  </div>;
}






