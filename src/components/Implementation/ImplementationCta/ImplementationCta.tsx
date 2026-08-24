import styles from "./ImplementationCta.module.css";

export default function ImplementationCta() {
  return (
    <aside className={styles.cta}>
      <div>
        <p className={styles.label}>Следующий шаг</p>
        <h3 className={styles.title}>Обсудим пилот под ваши задачи</h3>
      </div>
      <a className={styles.link} href="#contact-form">
        Запланировать встречу <span aria-hidden="true">↗</span>
      </a>
    </aside>
  );
}
