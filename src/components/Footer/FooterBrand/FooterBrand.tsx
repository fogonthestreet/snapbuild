import cx from "classnames";

import { copy } from "@/content/strings";
import { assetPath, sitePath } from "@/lib/assetPath";
import styles from "../Footer.module.css";

export default function FooterBrand() {
  return <div className={cx(styles.ddsFooterBrand)}><a className={cx(styles.ddsFooterLogo)} href={sitePath()} aria-label="Снэпбилд" data-cms-link="footer.logo.href" data-cms-no-generate="" target="_self"><img src={assetPath("/snapbuild/images/brand/582db07d8ccd60da.svg")} data-cms-logo="" data-cms-image="footer.logo" data-cms-no-generate="" alt="Снэпбилд" width="153" height="22" /></a><p className={cx(styles.ddsFooterTagline)} data-cms-key="footer.tagline">{copy.Footer.tagline}</p></div>;
}
