import cx from "classnames";
import LogoItem from "../LogoItem";
import styles from "../Logos.module.css";

const logos = [
  ["/snapbuild/images/logos/5cd01de0b6a5e001.svg", "ddsMarqueeItem3", "logos.marquee.asset-3"],
  ["/snapbuild/images/logos/ee341193d7cf46d6.svg", "ddsMarqueeItem4", "logos.marquee.asset-4"],
  ["/snapbuild/images/logos/logo-avito.svg", "ddsMarqueeItem7", "logos.marquee.asset-7"],
  ["/snapbuild/images/logos/logo-cian.svg", "ddsMarqueeItem8", "logos.marquee.asset-8"],
  ["/snapbuild/images/logos/logo-lenta.svg", "ddsMarqueeItem10", "logos.marquee.asset-10"],
] as const;

export default function LogoTrack() {
  return <div className={cx(styles.ddsMarqueeTrack)} data-marquee-built="">
    {[false, true].map((hidden) => <div className={cx(styles.ddsMarqueeContent)} aria-hidden={hidden || undefined} key={String(hidden)}>
      {logos.map(([src, variant, cmsKey], index) => <LogoItem key={`${src}-${hidden}`} src={src} variant={variant} index={index + (hidden ? logos.length : 0)} cmsKey={hidden ? undefined : cmsKey} hidden={hidden} />)}
    </div>)}
  </div>;
}


