"use client";

import { useEffect, useState } from "react";
import cx from "classnames";

import UseCaseCard from "../UseCaseCard";
import UseCasesMedia from "../UseCasesMedia";
import type { UseCaseItem } from "../useCases.types";
import styles from "./UseCasesContent.module.css";

type UseCasesContentProps = {
  activeItem: number;
  allItems: readonly UseCaseItem[];
  items: readonly UseCaseItem[];
  selectedTab: number;
  onSelectItem: (index: number) => void;
};

export default function UseCasesContent({
  activeItem,
  allItems,
  items,
  selectedTab,
  onSelectItem,
}: UseCasesContentProps) {
  const [revealedTab, setRevealedTab] = useState(selectedTab);
  const activeMedia = items[activeItem]?.media ?? "";

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setRevealedTab(selectedTab);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [selectedTab]);

  return (
    <div
      aria-labelledby={`use-cases-tab-${selectedTab + 1}`}
      className={cx(styles.body)}
      id="use-cases-panel"
      role="tabpanel"
    >
      <div className={cx(styles.list)}>
        {items.map((item, index) => (
          <UseCaseCard
            active={activeItem === index && revealedTab === selectedTab}
            item={item}
            key={item.media}
            onSelect={() => onSelectItem(index)}
          />
        ))}
      </div>

      <div className={cx(styles.media)}>
        <UseCasesMedia activeMedia={activeMedia} items={allItems} />
      </div>
    </div>
  );
}


