import type { ReactNode } from "react";
import cx from "classnames";
import styles from "../Compare.module.css";

export function CompareRow({ children, header = false }: { children: ReactNode; header?: boolean }) {
  return <div className={cx(styles.sdsCompareRow, header && styles.sdsCompareRowHead)} role="row">{children}</div>;
}






