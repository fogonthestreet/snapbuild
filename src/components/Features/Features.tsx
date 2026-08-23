import cx from "classnames";

import { copy } from "@/content/strings";
import revealStyles from "../ScrollReveal/ScrollReveal.module.css";
import { FeaturePoint } from "./FeaturePoint";
import styles from "./Features.module.css";

const featurePoints = [
  { image: "/snapbuild/images/security/security-approved-models.webp", imageCmsKey: "features.why-safe.asset-1", titleCmsKey: "features.why-safe.point1.title", descCmsKey: "features.why-safe.point1.desc", title: copy.Features.approvedModelsTitle, description: copy.Features.approvedModelsDescription, icon: "в—€" },
  { image: "/snapbuild/images/security/security-private-cloud.webp", imageCmsKey: "features.why-safe.asset-2", titleCmsKey: "features.why-safe.point2.title", descCmsKey: "features.why-safe.point2.desc", title: copy.Features.privateCloudTitle, description: copy.Features.privateCloudDescription, icon: "вЃ" },
  { image: "/snapbuild/images/security/security-ai-stack.webp", imageCmsKey: "features.why-safe.asset-3", titleCmsKey: "features.why-safe.point3.title", descCmsKey: "features.why-safe.point3.desc", title: copy.Features.aiStackTitle, description: copy.Features.aiStackDescription, icon: "в‰‹" },
] as const;

export default function Features() {
  return (
    <section className={cx(styles.features, styles.ddsWhySafe, revealStyles.reveal)} data-scroll-reveal="" data-cms-section="features.why-safe" data-section-id="019f8703-47cb-7695-a38e-b7781d900968" data-template-id="8a8f2914-d500-5af5-b0ba-da908818f412" id="features">
      <h2 className={cx(styles.ddsWhySafeSectionTitle)}>{copy.Features.headline}</h2>
      <div className={cx(styles.ddsWhySafePoints)}>
        {featurePoints.map((point) => <FeaturePoint key={point.image} {...point} />)}
      </div>
    </section>
  );
}


