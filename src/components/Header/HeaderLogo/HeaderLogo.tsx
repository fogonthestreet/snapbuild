import { assetPath, sitePath } from "@/lib/assetPath";
import styles from "../Header.module.css";
export default function HeaderLogo() {
  return (
    <a
      className={styles.ddsMainLogo}
      href={sitePath()}
      aria-label="Снэпбилд"
      data-cms-link="header.logo.href"
      data-cms-no-generate=""
      target="_self"
      data-cms-link-kind="page"
      data-cms-link-page-id="019f7fde-df04-7ed1-b554-24792c0e689c"
    >
      <img
        src={assetPath("/snapbuild/images/brand/582db07d8ccd60da.svg")}
        data-cms-logo=""
        data-cms-image="header.logo"
        data-cms-no-generate=""
        alt="Снэпбилд"
        width="153"
        height="22"
      />
    </a>
  );
}
