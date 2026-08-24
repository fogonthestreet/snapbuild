import { copy } from "@/content/strings";
import { assetPath } from "@/lib/assetPath";
import styles from "./TestimonialCard.module.css";

type TestimonialCardProps = { quote: string; name: string; role: string; image: string };

export default function TestimonialCard({ quote, name, role, image }: TestimonialCardProps) {
  return <article className={styles.card}>
    <div className={styles.cardTop}><img className={styles.cardAvatar} src={assetPath(image)} alt="" /></div>
    <p className={styles.cardQuote}>{copy.Testimonials.quoteMark}{quote}{copy.Testimonials.quoteMark}</p>
    <footer><strong>{name}</strong><small>{role}</small></footer>
  </article>;
}
