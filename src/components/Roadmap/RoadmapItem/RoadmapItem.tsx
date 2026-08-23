import cx from "classnames";
import styles from "../Roadmap.module.css";
export type RoadmapItemData = { id: number; title: string; description: string; date: string; reached: boolean };
export default function RoadmapItem({ item }: { item: RoadmapItemData }) { return <article className={cx(styles.ddsRmapItem, item.reached && styles.isReached)}><span className={cx(styles.ddsRmapDot)}><span className={cx(styles.ddsRmapDotHalo)} /><span className={cx(styles.ddsRmapDotCore)} /></span><div className={cx(styles.ddsRmapBody)}><h3 className={cx(styles.ddsRmapName)} data-cms-key={`roadmap.platform.item${item.id}.title`}>{item.title}</h3><p className={cx(styles.ddsRmapDesc)} data-cms-key={`roadmap.platform.item${item.id}.desc`}>{item.description}</p><p className={cx(styles.ddsRmapDate)} data-cms-key={`roadmap.platform.item${item.id}.date`}>{item.date}</p></div></article>; }


