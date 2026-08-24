import { copy } from "@/content/strings";
import styles from "./TestimonialsHeader.module.css";

export default function TestimonialsHeader() {
  return <header className={styles.header}>
    <div>
      <h2 className={styles.title}>{copy.Testimonials.title}</h2>
    </div>
  </header>;
}
