import { copy } from "@/content/strings";
import styles from "./ContactFormIntro.module.css";
export default function ContactFormIntro() {
  return (
    <div className={styles.intro}>
      <h2 className={styles.title}>{copy.ContactForm.title}</h2>
      <p className={styles.description}>{copy.ContactForm.description}</p>
    </div>
  );
}
