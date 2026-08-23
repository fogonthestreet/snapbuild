import cx from "classnames";
import { copy } from "@/content/strings";
import styles from "../Roadmap.module.css";
export default function RoadmapHeader() { return <header className={cx(styles.ddsRmapHeader)}><h2 className={cx(styles.ddsRmapTitle)} data-cms-key="roadmap.platform.title">{copy.Roadmap.headline}</h2><p className={cx(styles.ddsRmapSubtitle)} data-cms-key="roadmap.platform.subtitle">{copy.Roadmap.description}</p></header>; }


