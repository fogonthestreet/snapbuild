import { copy } from "@/content/strings";
import styles from "../Header.module.css";
const links = [
  [
    "/#use-cases",
    "header.nav.features.href.mobile",
    "header.nav.features.mobile",
    copy.Header.mobileFeatures,
  ],
  [
    "/#process",
    "header.nav.product.href.mobile",
    "header.nav.product.mobile",
    copy.Header.mobileProduct,
  ],
  [
    "/#features",
    "header.nav.safety.href.mobile",
    "header.nav.safety.mobile",
    copy.Header.mobileSecurity,
  ],
  [
    "/#faq",
    "header.nav.faq.href.mobile",
    "header.nav.faq.mobile",
    copy.Header.mobileFaq,
  ],
] as const;

type HeaderMobileMenuProps = {
  isMenuOpen: boolean;
  onNavigate: () => void;
};

export default function HeaderMobileMenu({ isMenuOpen, onNavigate }: HeaderMobileMenuProps) {
  return (
    <nav
      className={styles.ddsMainMenu}
      id="dds-main-menu"
      aria-label="Мобильная навигация"
      aria-hidden={!isMenuOpen}
    >
      {links.map(([href, cmsLink, cmsKey, text]) => (
        <a
          className={styles.ddsMainMenuLink}
          href={href}
          data-cms-link={cmsLink}
          key={href}
          onClick={onNavigate}
        >
          <span
            data-cms-key={cmsKey}
            data-cms-generation-group={cmsKey.replace(".mobile", "")}
          >
            {text}
          </span>
        </a>
      ))}
      <a
        className={`${styles.ddsBtn} ${styles.ddsBtnL} ${styles.ddsBtnSecondary}`}
        href="https://builder.snapbuild.ru/"
        data-cms-link="header.cta.demo.href.mobile"
        onClick={onNavigate}
      >
        <span
          data-cms-key="header.cta.demo.mobile"
          data-cms-generation-group="header.cta.demo"
        >
          {copy.Header.mobileCta}
        </span>
      </a>
    </nav>
  );
}
