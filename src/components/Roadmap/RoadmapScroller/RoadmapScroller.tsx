"use client";
import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import cx from "classnames";
import RoadmapItem, { type RoadmapItemData } from "../RoadmapItem";
import styles from "../Roadmap.module.css";
export default function RoadmapScroller({ items, progress }: { items: RoadmapItemData[]; progress: number }) { const ref = useRef<HTMLDivElement>(null); useEffect(() => { const scroller = ref.current; if (!scroller) return; let dragging = false; let startX = 0; let startLeft = 0; const down = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; dragging = true; startX = e.pageX; startLeft = scroller.scrollLeft; scroller.classList.add(styles.isDragging); e.preventDefault(); }; const move = (e: PointerEvent) => { if (dragging) scroller.scrollLeft = startLeft - (e.pageX - startX); }; const up = () => { if (dragging) { dragging = false; scroller.classList.remove(styles.isDragging); } }; scroller.addEventListener("pointerdown", down); window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up); window.addEventListener("blur", up); return () => { scroller.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); window.removeEventListener("blur", up); }; }, []); return <div className={cx(styles.ddsRmapScroller)} ref={ref} data-dds-drag-scroll=""><div className={cx(styles.ddsRmapTrack)} style={{ "--dds-rmap-progress": progress } as CSSProperties}>{items.map(item => <RoadmapItem item={item} key={item.id} />)}</div></div>; }


