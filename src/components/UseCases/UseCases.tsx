"use client";

import { useEffect, useState } from "react";
import cx from "classnames";

import UseCasesContent from "./UseCasesContent";
import UseCasesHeader from "./UseCasesHeader";
import { useCasesTabs } from "@/content/strings";
import revealStyles from "../ScrollReveal/ScrollReveal.module.css";
import styles from "./UseCases.module.css";

const AUTO_ADVANCE_DELAY = 8000;
const allItems = useCasesTabs.flatMap((tab) => tab.items);

export default function UseCases() {
  const [selectedTab, setSelectedTab] = useState(0);
  const [activeItem, setActiveItem] = useState(0);

  const items = useCasesTabs[selectedTab].items;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      if (activeItem < items.length - 1) {
        setActiveItem((current) => current + 1);
        return;
      }

      setSelectedTab((current) => (current + 1) % useCasesTabs.length);
      setActiveItem(0);
    }, AUTO_ADVANCE_DELAY);

    return () => window.clearTimeout(timer);
  }, [activeItem, items.length, selectedTab]);

  const selectTab = (index: number) => {
    setSelectedTab(index);
    setActiveItem(0);
  };

  return (
    <section
      className={cx(styles.useCases, revealStyles.reveal)}
      data-cms-section="use-cases.tabs"
      data-scroll-reveal=""
      data-section-id="019f8703-47cb-7689-a38e-b7781d811c91"
      id="use-cases"
    >
      {useCasesTabs.map((tab, index) => (
        <input
          checked={selectedTab === index}
          className={cx(styles.radio)}
          id={`use-cases-radio-${index + 1}`}
          key={tab.label}
          name="use-cases-tabs"
          onChange={() => selectTab(index)}
          type="radio"
        />
      ))}

      <div className={cx(styles.inner)}>
        <UseCasesHeader selectedTab={selectedTab} />
        <UseCasesContent
          activeItem={activeItem}
          allItems={allItems}
          items={items}
          onSelectItem={setActiveItem}
          selectedTab={selectedTab}
        />
      </div>
    </section>
  );
}


