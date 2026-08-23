"use client";

import { useEffect, useState } from "react";

import HeroIntro from "./HeroIntro";
import HeroMedia from "./HeroMedia";
import styles from "./Hero.module.css";

export default function Hero() {
  const [motionReady, setMotionReady] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMotionReady(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <section className={styles.hero} data-cms-section="hero.app-preview" data-section-id="019f8703-47cb-764d-a38e-b7781ba86d98" data-template-id="a271bc92-1b82-5fa8-ac69-76260677f17b" id="hero">
      <div className={styles.card}>
        <div className={styles.inner}>
          <HeroIntro motionReady={motionReady} />
          <HeroMedia motionReady={motionReady} />
        </div>
      </div>
    </section>
  );
}


