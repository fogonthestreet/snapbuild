import { copy } from "@/content/strings";
import styles from "../Header.module.css";
const links = [["/#process","header.nav.product.href","header.nav.product",copy.Header.product],["/#use-cases","header.nav.features.href","header.nav.features",copy.Header.features],["/#features","header.nav.safety.href","header.nav.safety",copy.Header.security],["/#faq","header.nav.faq.href","header.nav.faq",copy.Header.faq]] as const;
export default function HeaderNav() { return <nav className={styles.ddsMainNav} aria-label="Р С›РЎРѓР Р…Р С•Р Р†Р Р…Р В°РЎРЏ Р Р…Р В°Р Р†Р С‘Р С–Р В°РЎвЂ Р С‘РЎРЏ">{links.map(([href,cmsLink,cmsKey,text])=><a className={styles.ddsMainLink} href={href} data-cms-link={cmsLink} key={href}><span data-cms-key={cmsKey} data-cms-generation-group={cmsKey}>{text}</span></a>)}</nav>; }







