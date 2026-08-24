import cx from "classnames";

import { assetPath } from "@/lib/assetPath";
import type { UseCaseItem } from "../useCases.types";
import styles from "./UseCasesMedia.module.css";

type UseCasesMediaProps = {
  activeMedia: string;
  items: readonly UseCaseItem[];
};

export default function UseCasesMedia({
  activeMedia,
  items,
}: UseCasesMediaProps) {
  return (
    <div className={cx(styles.panel)}>
      {items.map((item) => (
        <img
          alt=""
          className={cx(
            styles.media,
            activeMedia === item.media && styles.mediaActive,
          )}
          height={1620}
          key={item.media}
          src={assetPath(item.media)}
          width={2880}
        />
      ))}
    </div>
  );
}


