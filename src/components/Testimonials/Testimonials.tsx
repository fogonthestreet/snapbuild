import cx from "classnames";

import revealStyles from "../ScrollReveal/ScrollReveal.module.css";
import styles from "./Testimonials.module.css";
import TestimonialCard from "./TestimonialCard/TestimonialCard";
import TestimonialsHeader from "./TestimonialsHeader/TestimonialsHeader";
import { testimonials } from "@/content/strings";

export default function Testimonials() {
  return (
    <section
      className={cx(styles.section, revealStyles.reveal)}
      data-cms-section="testimonials"
      data-scroll-reveal=""
      id="testimonials"
    >
      <TestimonialsHeader />
      <div className={styles.grid}>
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.name} {...testimonial} />
        ))}
      </div>
    </section>
  );
}
