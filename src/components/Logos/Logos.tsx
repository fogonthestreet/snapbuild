import cx from "classnames";

import { copy } from "@/content/strings";
import styles from "./Logos.module.css";
import LogoTrack from "./LogoTrack";

export default function Logos() {
  return (
    <section className={cx(styles.logos, styles.ddsLogos, styles.ddsMarquee)} data-scroll-reveal="" data-cms-section="logos.marquee" data-section-id="019f8703-47cb-7669-a38e-b7781c7e8174" data-template-id="e49c66ed-927c-5596-8eb2-bd01ea1cbc23" id="logos">
      <p className={cx(styles.ddsMarqueeEyebrow)} data-cms-key="logos.eyebrow">{copy.Logos.eyebrow}</p>
      <LogoTrack />
    </section>
  );
}


