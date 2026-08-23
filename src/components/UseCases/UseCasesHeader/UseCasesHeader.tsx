"use client";

import { useEffect, useRef } from "react";
import cx from "classnames";

import { copy } from "@/content/strings";

import { useCasesTabs } from "@/content/strings";
import styles from "./UseCasesHeader.module.css";

type UseCasesHeaderProps = {
  selectedTab: number;
};

export default function UseCasesHeader({ selectedTab }: UseCasesHeaderProps) {
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLLabelElement | null>>([]);

  useEffect(() => {
    const tabs = tabsRef.current;
    const activeTab = tabRefs.current[selectedTab];

    if (
      !tabs ||
      !activeTab ||
      !window.matchMedia("(min-width: 768px) and (max-width: 1023px)").matches
    ) {
      return;
    }

    const targetLeft =
      activeTab.offsetLeft - (tabs.clientWidth - activeTab.offsetWidth) / 2;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    tabs.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [selectedTab]);

  return (
    <div className={cx(styles.header)}>
      <h2 className={cx(styles.title)} data-cms-key="use-cases.title">
        <span className={cx(styles.wide)}>{copy.UseCases.headline}</span>
        <span className={cx(styles.narrow)} data-cms-key="use-cases.title-narrow">{copy.UseCases.headlineMobile}</span>
      </h2>

      <div className={cx(styles.tabs)} ref={tabsRef} role="tablist">
        {useCasesTabs.map((tab, index) => (
          <label
            className={cx(styles.tab, selectedTab === index && styles.tabActive)}
            data-cms-key={`use-cases.tab${index + 1}`}
            htmlFor={`use-cases-radio-${index + 1}`}
            id={`use-cases-tab-${index + 1}`}
            key={tab.label}
            role="tab"
            aria-selected={selectedTab === index}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
          >
            {tab.label}
          </label>
        ))}
      </div>
    </div>
  );
}


