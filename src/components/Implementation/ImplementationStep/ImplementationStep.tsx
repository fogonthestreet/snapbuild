import styles from "./ImplementationStep.module.css";

type ImplementationStepProps = {
  number: string;
  title: string;
  description: string;
  detail: string;
};

export default function ImplementationStep({ number, title, description, detail }: ImplementationStepProps) {
  return (
    <li className={styles.step}>
      <div className={styles.topline}>
        <span className={styles.number}>{number}</span>
        <span className={styles.marker} aria-hidden="true" />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
      <p className={styles.detail}>{detail}</p>
    </li>
  );
}
