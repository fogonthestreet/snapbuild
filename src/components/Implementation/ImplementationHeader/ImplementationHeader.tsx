import styles from "./ImplementationHeader.module.css";

export default function ImplementationHeader() {
  return (
    <header className={styles.header}>
      <h2 className={styles.title} data-cms-key="implementation.title">
        От первого аудита до работы команды
      </h2>
    </header>
  );
}
