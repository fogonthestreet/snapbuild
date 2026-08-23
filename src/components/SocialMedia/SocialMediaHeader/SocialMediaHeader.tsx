import styles from "./SocialMediaHeader.module.css";
export function SocialMediaHeader({ title }: { title: string }) { return <header className={styles.header}><h2 className={styles.title}>{title}</h2></header>; }
