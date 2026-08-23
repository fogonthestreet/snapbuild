import cx from "classnames";
import styles from "./Footer.module.css";
import FooterBrand from "./FooterBrand";
import FooterLegal from "./FooterLegal";
import FooterLinks from "./FooterLinks";

export default function Footer() {
  return <section className={cx(styles.footer, styles.ddsFooter)} data-cms-section="footer.main" data-section-id="019f8703-47cb-76e5-a38e-b7781f24944c" data-template-id="3dfda3e0-7355-520c-8dc1-84bba71c9907" id="footer"><div className={cx(styles.ddsFooterTop)}><FooterBrand /><FooterLinks /></div><FooterLegal /></section>;
}


