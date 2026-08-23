
import { copy } from "@/content/strings";
import styles from "../Compare.module.css";
import { CompareCell } from "../CompareCell";
import { CompareRow } from "../CompareRow";

const c = copy.Compare;

export function CompareTable() {
  return <div className={styles.sdsCompareTable} role="table">
    <div className={styles.sdsCompareBrandBorder} aria-hidden="true" />
    <CompareRow header><CompareCell label cmsKey="compare.head.feature">{c.featureLabel}</CompareCell><CompareCell cmsKey="compare.head.brand">{c.snapbuild}</CompareCell><CompareCell cmsKey="compare.head.c1">{c.figmaMcp}</CompareCell><CompareCell narrow cmsKey="compare.head.c2">{c.noCodePlatforms}</CompareCell><CompareCell cmsKey="compare.head.c3">{c.cursor}</CompareCell><CompareCell cmsKey="compare.head.c4">{c.traditional}</CompareCell></CompareRow>
    <CompareRow><CompareCell label cmsKey="compare.r1.label">{c.timeToMarket}</CompareCell><CompareCell cmsKey="compare.r1.brand">{c.snapbuildTime}</CompareCell><CompareCell cmsKey="compare.r1.c1">{c.figmaMcpTime}</CompareCell><CompareCell cmsKey="compare.r1.c2">{c.cursorTime}</CompareCell><CompareCell cmsKey="compare.r1.c3">{c.traditionalTime}</CompareCell><CompareCell cmsKey="compare.r1.c4">{c.traditionalTime}</CompareCell></CompareRow>
    <CompareRow><CompareCell label cmsKey="compare.r2.label">{c.designSystem}</CompareCell><CompareCell cmsKey="compare.r2.brand">{c.snapbuildAccuracy}<br />{c.accuracyLabel}</CompareCell><CompareCell cmsKey="compare.r2.c1">{c.figmaMcpAccuracy}</CompareCell><CompareCell cmsKey="compare.r2.c2">{c.templates}</CompareCell><CompareCell cmsKey="compare.r2.c3">{c.figmaMcpWorkflow}</CompareCell><CompareCell cmsKey="compare.r2.c4">{c.cursorWorkflow}</CompareCell></CompareRow>
    <CompareRow><CompareCell label cmsKey="compare.r3.label">{c.visualEditor}</CompareCell><CompareCell check cmsKey="compare.r3.brand">{c.snapbuildAi}</CompareCell><CompareCell cmsKey="compare.r3.c1">{c.figmaMcpVisualEditor}</CompareCell><CompareCell check cmsKey="compare.r3.c2" /><CompareCell cmsKey="compare.r3.c3">{c.cursorVisualEditor}</CompareCell><CompareCell cmsKey="compare.r3.c4">{c.traditionalVisualEditor}</CompareCell></CompareRow>
    <CompareRow><CompareCell label cmsKey="compare.r4.label">{c.requiredSkills}</CompareCell><CompareCell cmsKey="compare.r4.brand">{c.snapbuildSkills}</CompareCell><CompareCell cmsKey="compare.r4.c1">{c.figmaMcpSkills}</CompareCell><CompareCell cmsKey="compare.r4.c2">{c.cursorSkills}</CompareCell><CompareCell cmsKey="compare.r4.c3">{c.traditionalSkills}</CompareCell><CompareCell cmsKey="compare.r4.c4">{c.fullTeam}</CompareCell></CompareRow>
  </div>;
}
