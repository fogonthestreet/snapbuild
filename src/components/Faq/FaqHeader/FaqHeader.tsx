import styles from "../Faq.module.css";

type FaqHeaderProps = { title: string; subtitle: string };

export default function FaqHeader({ title, subtitle }: FaqHeaderProps) {
  return (
    <div className={styles.ddsAccordionHeader}>
      <h2 className={styles.ddsAccordionTitle} data-cms-key="faq.title">
        {title}
      </h2>
      <p className={styles.ddsAccordionSubtitle} data-cms-key="faq.subtitle">
        {subtitle}
      </p>
    </div>
  );
}
