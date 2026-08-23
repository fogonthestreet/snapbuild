import cx from "classnames";

import revealStyles from "../ScrollReveal/ScrollReveal.module.css";
import styles from "./Cta.module.css";
import { CtaActions } from "./CtaActions";
import { CtaBackground } from "./CtaBackground";
import { CtaIntro } from "./CtaIntro";

export default function Cta() {
  return (
    <section className={cx(styles.cta, styles.ddsCta, styles.ddsLaunch, revealStyles.reveal)} data-scroll-reveal="" data-cms-section="cta.launch" data-section-id="019f8703-47cb-76d5-a38e-b7781f231618" data-template-id="446caefe-0e6d-4699-bc97-768d73d57176" data-section-type="cta" data-section-name="Призыв к действию — Запуск" id="cta">
      <CtaBackground />
      <div className={cx(styles.ddsLaunchContent)}>
        <CtaIntro />
        <CtaActions />
      </div>
    </section>
  );
}


