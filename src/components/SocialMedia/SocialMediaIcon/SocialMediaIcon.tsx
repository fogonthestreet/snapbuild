import { assetPath } from "@/lib/assetPath";

import styles from "./SocialMediaIcon.module.css";

export function SocialMediaIcon({ image, href, depth }: { image: string; href: string; depth: number }) {
  return <a className={styles.icon} data-depth={depth} href={href} target="_blank" rel="noreferrer"><img src={assetPath(`/snapbuild/images/social-media/${image}`)} alt="" /></a>;
}
