import { copy } from "@/content/strings";
import styles from "../Header.module.css";

type HeaderActionsProps = {
  isMenuOpen: boolean;
  onMenuToggle: () => void;
};

export default function HeaderActions({ isMenuOpen, onMenuToggle }: HeaderActionsProps) {
  return (
    <div className={styles.ddsMainActions}>
      <a
        className={`${styles.ddsBtn} ${styles.ddsBtnL} ${styles.ddsBtnSecondary} ${styles.ddsMainDemo}`}
        href="https://builder.snapbuild.ru/"
        data-node-id="2804:15383"
        data-cms-link="header.cta.demo.href"
        target="_self"
      >
        <span
          data-cms-key="header.cta.demo"
          data-cms-generation-group="header.cta.demo"
        >
          {copy.Header.cta}
        </span>
      </a>
      <button
        className={styles.ddsMainBurger}
        type="button"
        aria-controls="dds-main-menu"
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
        onClick={onMenuToggle}
      >
        <span className={styles.ddsMainBurgerIcon} />
      </button>
    </div>
  );
}
