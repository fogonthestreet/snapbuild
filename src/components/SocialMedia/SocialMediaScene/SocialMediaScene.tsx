"use client";
import { useEffect, useRef } from "react";
import { SocialMediaIcon } from "../SocialMediaIcon/SocialMediaIcon";
import styles from "./SocialMediaScene.module.css";
type Channel = { image: string; href: string; depth: number };
export function SocialMediaScene({ channels }: { channels: readonly Channel[] }) {
  const sceneRef = useRef<HTMLDivElement>(null); const frameRef = useRef<number | null>(null);
  useEffect(() => { const move = (e: PointerEvent) => { const scene = sceneRef.current; if (!scene || matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(hover: none)").matches) return; const x = e.clientX / innerWidth * 2 - 1; const y = e.clientY / innerHeight * 2 - 1; if (frameRef.current) cancelAnimationFrame(frameRef.current); frameRef.current = requestAnimationFrame(() => { scene.style.setProperty("--scene-x", `${x}`); scene.style.setProperty("--scene-y", `${y}`); }); }; addEventListener("pointermove", move); return () => { removeEventListener("pointermove", move); if (frameRef.current) cancelAnimationFrame(frameRef.current); }; }, []);
  return <div className={styles.scene} ref={sceneRef}><div className={styles.icons}>{channels.map((channel) => <SocialMediaIcon {...channel} key={channel.image} />)}</div></div>;
}
