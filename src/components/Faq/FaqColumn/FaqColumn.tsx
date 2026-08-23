import FaqItem, { type FaqItemData } from "../FaqItem";
import styles from "../Faq.module.css";

export default function FaqColumn({ items }: { items: FaqItemData[] }) {
  return (
    <div className={styles.ddsAccordionCol}>
      {items.map((item) => (
        <FaqItem key={item.id} item={item} />
      ))}
    </div>
  );
}
