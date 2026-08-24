import type { CSSProperties } from "react";
import { assetPath } from "@/lib/assetPath";
import styles from "../Faq.module.css";

export type FaqItemData = {
  id: number;
  question: string;
  answer: string;
  answerKey: string;
  extra?: string[];
};

export default function FaqItem({ item }: { item: FaqItemData }) {
  const inputId = `dds-faq-${item.id}`;
  return (
    <div
      className={styles.ddsAccordionItem}
      data-cms-node={`faq.accordion.item-${item.id}`}
      data-cms-interaction="disclosure"
      data-label={`Р’РѕРїСЂРѕСЃ FAQ ${item.id}`}
    >
      <input
        type="checkbox"
        id={inputId}
        className={styles.ddsAccordionState}
        data-cms-interaction-control=""
      />
      <label className={styles.ddsAccordionHead} htmlFor={inputId}>
        <p
          className={styles.ddsAccordionQuestion}
          data-cms-key={`faq.q${item.id}`}
        >
          {item.question}
        </p>
        <span className={styles.ddsAccordionIcon}>
          <img
            src={assetPath("/snapbuild/images/faq/c2663c497fb468e1.webp")}
            style={{ display: "block", objectFit: "fill" } as CSSProperties}
            width="100%"
            height="100%"
            data-cms-image={`faq.accordion.asset-${item.id}`}
            data-cms-no-generate=""
            alt=""
          />
        </span>
      </label>
      <div className={styles.ddsAccordionPanel}>
        <p className={styles.ddsAccordionAnswer} data-cms-key={item.answerKey}>
          {item.answer}
          {item.extra?.map((paragraph) => (
            <span key={paragraph}>
              <br />
              <br />
              {paragraph}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
