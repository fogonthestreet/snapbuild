import { copy } from "@/content/strings";
import styles from "./TestimonialsHeader.module.css";

export default function TestimonialsHeader() {
  return <header className={styles.header}>
    <div>
      <p className={styles.eyebrow}>{copy.Testimonials.eyebrow}</p>
      <h2 className={styles.title}>{copy.Testimonials.title}</h2>
    </div>
  </header>;
}
