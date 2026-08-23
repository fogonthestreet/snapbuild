import cx from "classnames";

import { copy } from "@/content/strings";
import revealStyles from "../ScrollReveal/ScrollReveal.module.css";
import ProcessCard from "./ProcessCard";
import ProcessHeader from "./ProcessHeader";
import styles from "./Process.module.css";

export default function Process() {
  return (
    <section className={cx(styles.process, styles.ddsSteps, revealStyles.reveal)} data-scroll-reveal="" data-cms-section="process.steps" data-section-id="019f8703-47cb-7679-a38e-b7781d2af330" data-template-id="02ea9305-ca82-5c8b-a776-2621cc40e43e" id="process">
      <ProcessHeader />
      <div className={cx(styles.ddsStepsGrid)}>
        <ProcessCard step={1} image="/snapbuild/images/process/84a4450b3827bc21.webp" name={copy.Process.designSystemTitle} nameMobile={copy.Process.designSystemMobileTitle} description={copy.Process.designSystemDescription} descriptionMobile={copy.Process.designSystemMobileDescription} />
        <ProcessCard step={2} image="/snapbuild/images/process/process-flexible-configuration.webp" name={copy.Process.flexibleConfigTitle} nameMobile={copy.Process.flexibleConfigMobileTitle} description={copy.Process.flexibleConfigDescription} descriptionMobile={copy.Process.flexibleConfigMobileDescription} responsiveImage />
        <ProcessCard step={3} image="/snapbuild/images/process/afe03eb4a67d5dfb.webp" name={copy.Process.consistencyTitle} nameMobile={copy.Process.consistencyMobileTitle} description={copy.Process.consistencyDescription} descriptionMobile={copy.Process.consistencyMobileDescription} />
      </div>
    </section>
  );
}


