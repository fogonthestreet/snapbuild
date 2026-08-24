import cx from "classnames";

import revealStyles from "../ScrollReveal/ScrollReveal.module.css";
import ImplementationCta from "./ImplementationCta/ImplementationCta";
import ImplementationHeader from "./ImplementationHeader/ImplementationHeader";
import ImplementationSteps from "./ImplementationSteps/ImplementationSteps";
import styles from "./Implementation.module.css";

export default function Implementation() {
  return (
    <section
      className={cx(styles.section, revealStyles.reveal)}
      data-cms-section="implementation"
      data-scroll-reveal=""
      id="implementation"
    >
      <ImplementationHeader />
      <ImplementationSteps />
      <ImplementationCta />
    </section>
  );
}
