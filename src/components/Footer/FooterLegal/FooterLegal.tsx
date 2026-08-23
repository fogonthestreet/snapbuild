import cx from "classnames";
import { copy } from "@/content/strings";
import styles from "../Footer.module.css";

export default function FooterLegal() {
  return <div className={cx(styles.ddsFooterLegal)}><p className={cx(styles.ddsFooterCopyright)} data-cms-key="footer.copyright">{copy.Footer.copyright}</p><a className={cx(styles.ddsFooterEmail)} href="mailto:hey@snapbuild.ru" data-cms-link="footer.legal.email.href" /><a data-cms-key="footer.legal.email" data-cms-link="footer.legal.email" href="mailto:hey@snapbuild.ru" style={{ color: "inherit", fontFamily: '"TT Commons Pro", sans-serif', fontSize: "14px", fontWeight: 500, letterSpacing: "normal", lineHeight: "20.0004px", textAlign: "start", textDecoration: "none", textTransform: "none" }} target="_blank" rel="noopener noreferrer">{copy.Footer.legalEmail}</a></div>;
}


