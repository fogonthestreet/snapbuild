import type { KeyboardEvent } from "react";
import cx from "classnames";

import type { UseCaseItem } from "../useCases.types";
import styles from "./UseCaseCard.module.css";

type UseCaseCardProps = {
  active: boolean;
  item: UseCaseItem;
  onSelect: () => void;
};

export default function UseCaseCard({
  active,
  item,
  onSelect,
}: UseCaseCardProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <article
      aria-pressed={active}
      className={cx(styles.card, active && styles.cardActive)}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
    >
      <h3 className={cx(styles.title)}>{item.title}</h3>
      <p className={cx(styles.description)}>
        <span>{item.description}</span>
      </p>
      <div className={cx(styles.progress)}>
        <div className={cx(styles.progressFill)} />
      </div>
    </article>
  );
}


