"use client";
import cx from "classnames";
import { copy } from "@/content/strings";
import revealStyles from "../ScrollReveal/ScrollReveal.module.css";
import RoadmapHeader from "./RoadmapHeader";
import RoadmapScroller from "./RoadmapScroller";
import styles from "./Roadmap.module.css";

const items = [
  [1, "sites", "december2025"],
  [2, "illustrations", "january2026"],
  [3, "designSystem", "february2026"],
  [4, "imageMode", "march2026"],
  [5, "videoGeneration", "april2026"],
  [6, "imageResizes", "may2026"],
  [7, "advancedEditor", "june2026"],
  [8, "canvas", "july2026"],
  [9, "aiMarketer", "august2026"],
  [10, "componentApproach", "september2026"],
  [11, "predictiveRecommendations", "october2026"],
  [13, "infrastructure", "november2026"],
] as const;

const roadmapItems = items.map(([id, key, date], index) => ({
  id,
  title: copy.Roadmap[`${key}Title`],
  description: copy.Roadmap[`${key}Description`],
  date: copy.Roadmap[date],
  reached: index < 9,
}));

export default function Roadmap() { return <section className={cx(styles.roadmap, styles.ddsRmap, revealStyles.reveal)} data-scroll-reveal="" data-cms-section="roadmap.platform" data-section-id="019f8703-47cb-76b5-a38e-b7781e65d44b" id="roadmap"><RoadmapHeader /><RoadmapScroller items={roadmapItems} progress={8} /></section>; }


