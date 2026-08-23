"use client";

import RevealObserver from "./RevealObserver";

const REVEAL_SELECTOR = "[data-scroll-reveal]";

export default function ScrollReveal() {
  return <RevealObserver selector={REVEAL_SELECTOR} />;
}


