import cx from "classnames";
import revealStyles from "../ScrollReveal/ScrollReveal.module.css";
import { SocialMediaHeader } from "./SocialMediaHeader/SocialMediaHeader";
import { SocialMediaScene } from "./SocialMediaScene/SocialMediaScene";
import { socialMediaContent } from "@/content/strings";
import styles from "./SocialMedia.module.css";

export default function SocialMedia() {
  return <section className={cx(styles.section, revealStyles.reveal)} data-cms-section="social-media" data-scroll-reveal="" id="social-media"><SocialMediaHeader title={socialMediaContent.title} /><SocialMediaScene channels={socialMediaContent.channels} /></section>;
}
