import { copy } from "@/content/strings";
import styles from "./ContactFormSuccess.module.css";
export default function ContactFormSuccess({
  onSendAnother,
}: {
  onSendAnother: () => void;
}) {
  return (
    <div className={styles.success}>
      <span className={styles.successIcon}>✓</span>
      <h3 className={styles.title}>{copy.ContactForm.successTitle}</h3>
      <p>{copy.ContactForm.successDescription}</p>
      <button
        className={styles.secondaryButton}
        onClick={onSendAnother}
        type="button"
      >
        {copy.ContactForm.sendAnother}
      </button>
    </div>
  );
}
