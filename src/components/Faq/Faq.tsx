import cx from "classnames";

import { copy } from "@/content/strings";
import revealStyles from "../ScrollReveal/ScrollReveal.module.css";
import FaqColumn from "./FaqColumn";
import FaqHeader from "./FaqHeader";
import styles from "./Faq.module.css";

export default function Faq() {
  return (
    <section className={cx(styles.faq, styles.ddsFaq, styles.ddsAccordion, revealStyles.reveal)} data-scroll-reveal="" data-cms-section="faq.accordion" data-section-id="019f8703-47cb-76c5-a38e-b7781ec54f1f" data-template-id="0b2a9570-0ea2-5b19-a79c-7d4f47af5430" id="faq">
      <FaqHeader title={copy.Faq.headline} subtitle={copy.Faq.description} />
      <div className={styles.ddsAccordionList}>
        <FaqColumn items={[
          { id: 8, question: copy.Faq.contentQuestion, answer: copy.Faq.contentIntro, answerKey: "faq.a8", extra: [copy.Faq.websitesAnswer, copy.Faq.imagesAnswer, copy.Faq.videoAnswer, copy.Faq.bannersAnswer, copy.Faq.presentationsAnswer, copy.Faq.contentSummary] },
          { id: 1, question: copy.Faq.brandAnalysisQuestion, answer: copy.Faq.brandAnalysisAnswer, answerKey: "faq.a1" },
          { id: 2, question: copy.Faq.exportQuestion, answer: copy.Faq.exportAnswer, answerKey: "faq.a2" },
          { id: 3, question: copy.Faq.designSystemQuestion, answer: copy.Faq.designSystemAnswer, answerKey: "faq.a3" },
        ]} />
        <FaqColumn items={[
          { id: 4, question: copy.Faq.aiDifferenceQuestion, answer: copy.Faq.aiDifferenceAnswer, answerKey: "faq.a4" },
          { id: 5, question: copy.Faq.noCodeDifferenceQuestion, answer: copy.Faq.noCodeDifferenceAnswer, answerKey: "faq.a5" },
          { id: 6, question: copy.Faq.aiToolsQuestion, answer: copy.Faq.aiToolsAnswer, answerKey: "faq.a6" },
          { id: 7, question: copy.Faq.privateCloudQuestion, answer: copy.Faq.privateCloudAnswer, answerKey: "faq.a7" },
        ]} />
      </div>
    </section>
  );
}


