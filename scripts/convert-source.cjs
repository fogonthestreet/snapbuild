const fs = require("node:fs");
const path = require("node:path");
const { parseDocument, DomUtils } = require("htmlparser2");
const postcss = require("postcss");
const selectorParser = require("postcss-selector-parser");

const root = path.resolve(__dirname, "..");
const sourceDir = path.join(root, "source");
const htmlFile = fs.readdirSync(sourceDir).find((file) => file.endsWith(".html"));
const html = fs.readFileSync(path.join(sourceDir, htmlFile), "utf8");
const document = parseDocument(html, { decodeEntities: true });

const componentNames = [
  "Header", "Hero", "Logos", "Process", "UseCases", "Compare",
  "Features", "Roadmap", "Faq", "Cta", "Footer",
];

const camelCase = (value) => value
  .replace(/^-+/, "")
  .replace(/-+([a-zA-Z0-9])/g, (_, letter) => letter.toUpperCase());

const sectionById = new Map();
for (const node of DomUtils.findAll((item) => item.type === "tag" && item.name === "section", document.children)) {
  if (node.attribs?.id) sectionById.set(node.attribs.id, node);
}

const classMap = new Map();
for (const node of DomUtils.findAll((item) => item.type === "tag", document.children)) {
  for (const className of (node.attribs?.class || "").split(/\s+/).filter(Boolean)) {
    classMap.set(className, camelCase(className));
  }
}

const attributeNames = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", readonly: "readOnly",
  maxlength: "maxLength", minlength: "minLength", srcset: "srcSet", crossorigin: "crossOrigin",
  autocomplete: "autoComplete", contenteditable: "contentEditable", spellcheck: "spellCheck",
  viewbox: "viewBox", "fill-rule": "fillRule", "clip-rule": "clipRule",
};
const booleanAttributes = new Set(["checked", "disabled", "hidden", "multiple", "required", "selected", "open", "autofocus"]);
const voidElements = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);

const convertAsset = (value) => {
  if (!value) return value;
  if (value.startsWith("assets/images/") || value.includes("_files/")) {
    const filename = path.basename(value);
    const fallbacks = {
      "process-flexible-configuration-mobile.webp": "process-flexible-configuration.webp",
      "process-flexible-configuration-tablet.webp": "process-flexible-configuration.webp",
      "security-ai-stack-mobile-v2.jpg": "security-ai-stack.webp",
      "security-approved-models-mobile-v2.jpg": "security-approved-models.webp",
      "security-private-cloud-mobile-v2.jpg": "security-private-cloud.webp",
    };
    return `/images/${fallbacks[filename] || filename}`;
  }
  return value;
};

const styleValue = (value) => {
  const declarations = value.split(";").map((item) => item.trim()).filter(Boolean);
  const entries = declarations.map((declaration) => {
    const separator = declaration.indexOf(":");
    if (separator < 0) return null;
    const rawKey = declaration.slice(0, separator).trim();
    const rawValue = declaration.slice(separator + 1).trim();
    const key = rawKey.startsWith("--") ? rawKey : camelCase(rawKey);
    const numeric = /^-?\d+(?:\.\d+)?$/.test(rawValue) ? rawValue : JSON.stringify(rawValue);
    return `${JSON.stringify(key)}: ${numeric}`;
  }).filter(Boolean);
  return `{ ${entries.join(", ")} } as CSSProperties`;
};

const copy = {};
const usedClasses = new Map();

function renderNode(node, componentName, depth = 2) {
  if (node.type === "text") {
    const text = node.data.replace(/[\t\r\n ]+/g, " ").trim();
    if (!text) return "";
    const key = `text${copy[componentName].length}`;
    copy[componentName].push(text);
    return `{copy.${componentName}.${key}}`;
  }
  if (node.type !== "tag") return "";

  const indent = "  ".repeat(depth);
  const childIndent = "  ".repeat(depth + 1);
  const attributes = [];
  for (const [rawName, rawValue] of Object.entries(node.attribs || {})) {
    if (rawName === "class") {
      const classes = rawValue.split(/\s+/).filter(Boolean);
      // The source page adds this state with an IntersectionObserver. Keep
      // the logos section dynamic: its reveal state also starts the marquee.
      if (depth === 2 && componentName !== "Logos" && classes.includes("dds-reveal") && !classes.includes("is-visible")) {
        classes.push("is-visible");
      }
      usedClasses.get(componentName).push(...classes);
      const args = classes.map((name) => `styles.${classMap.get(name)}`);
      attributes.push(`className={cx(${args.join(", ")})}`);
      continue;
    }
    if (rawName === "style") {
      if (rawValue.trim()) attributes.push(`style={${styleValue(rawValue)}}`);
      continue;
    }
    const name = attributeNames[rawName] || rawName;
    if (booleanAttributes.has(rawName)) {
      attributes.push(name);
      continue;
    }
    let value = rawValue;
    if (["src", "srcset"].includes(rawName)) value = convertAsset(value);
    if (rawName === "href" && value === "https://snapbuild.ru/") value = "/";
    if (rawName === "href" && value.startsWith("https://snapbuild.ru/#")) value = value.replace("https://snapbuild.ru/", "/");
    if (name === "tabIndex" && /^-?\d+$/.test(value)) attributes.push(`${name}={${value}}`);
    else attributes.push(`${name}=${JSON.stringify(value)}`);
  }

  const open = `<${node.name}${attributes.length ? " " + attributes.join(" ") : ""}`;
  if (voidElements.has(node.name)) return `${open} />`;
  const children = node.children.map((child) => renderNode(child, componentName, depth + 1)).filter(Boolean);
  if (!children.length) return `${open}></${node.name}>`;
  if (children.length === 1 && !children[0].startsWith("<")) return `${open}>${children[0]}</${node.name}>`;
  return `${open}>\n${children.map((child) => `${childIndent}${child}`).join("\n")}\n${indent}</${node.name}>`;
}

for (const componentName of componentNames) {
  const id = componentName === "UseCases" ? "use-cases" : componentName.toLowerCase();
  const section = sectionById.get(id);
  if (!section) throw new Error(`Section #${id} was not found`);
  copy[componentName] = [];
  usedClasses.set(componentName, []);
  const jsx = renderNode(section, componentName);
  const directory = path.join(root, "src", "components", componentName);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, "index.ts"), `export { default } from "./${componentName}";\n`, "utf8");
  const typeImport = jsx.includes("as CSSProperties") ? 'import type { CSSProperties } from "react";\n' : "";
  let componentSource = `${typeImport}import cx from "classnames";\n\nimport { copy } from "@/content/strings";\nimport styles from "./${componentName}.module.css";\n\nexport default function ${componentName}() {\n  return (\n    ${jsx}\n  );\n}\n`;
  if (componentName === "Header") {
    componentSource = componentSource
      .replace('import cx from "classnames";', '"use client";\n\nimport { useEffect, useState } from "react";\nimport cx from "classnames";')
      .replace(
        "export default function Header() {",
        "export default function Header() {\n  const [isScrolled, setIsScrolled] = useState(false);\n\n  useEffect(() => {\n    const updateHeader = () => setIsScrolled(window.scrollY > 12);\n    updateHeader();\n    window.addEventListener(\"scroll\", updateHeader, { passive: true });\n    return () => window.removeEventListener(\"scroll\", updateHeader);\n  }, []);",
      )
      .replace("styles.ddsMain, styles.isScrolled)}", "styles.ddsMain, isScrolled && styles.isScrolled)}");
  }
  if (componentName === "Logos") {
    componentSource = componentSource
      .replace('import cx from "classnames";', '"use client";\n\nimport { useEffect, useRef, useState } from "react";\nimport cx from "classnames";')
      .replace(
        "export default function Logos() {",
        "export default function Logos() {\n  const rootRef = useRef<HTMLElement>(null);\n  const [isVisible, setIsVisible] = useState(false);\n\n  useEffect(() => {\n    const root = rootRef.current;\n    if (!root || window.matchMedia(\"(prefers-reduced-motion: reduce)\").matches || !(\"IntersectionObserver\" in window)) {\n      setIsVisible(true);\n      return;\n    }\n\n    const observer = new IntersectionObserver(([entry]) => {\n      if (entry?.isIntersecting) {\n        setIsVisible(true);\n        observer.disconnect();\n      }\n    }, { threshold: 0.12, rootMargin: \"0px 0px -8% 0px\" });\n\n    observer.observe(root);\n    return () => observer.disconnect();\n  }, []);",
      )
      .replace("<section className=", "<section ref={rootRef} className=")
      .replace("styles.ddsReveal, styles.isLogosRevealed)", "styles.isLogosRevealed)")
      .replace("styles.isLogosRevealed)}", "styles.isLogosRevealed, isVisible && styles.isVisible)}")
      .replace('import type { CSSProperties } from "react";\n"use client";', '"use client";\n\nimport type { CSSProperties } from "react";');
  }
  if (componentName === "UseCases") {
    componentSource = componentSource
      .replace('import type { CSSProperties } from "react";', '"use client";\n\nimport { useEffect, useState } from "react";\nimport type { CSSProperties } from "react";')
      .replace(
        "export default function UseCases() {",
        "export default function UseCases() {\n  useEffect(() => {\n    const root = document.getElementById(\"use-cases\");\n    if (!root) return;\n    const sets = Array.from(root.querySelectorAll<HTMLElement>(\".\" + styles.ddsTabsPointsSet));\n    const media = Array.from(root.querySelectorAll<HTMLElement>(\".\" + styles.ddsTabsMedia));\n    const cardsFor = (set: HTMLElement) => Array.from(set.children) as HTMLElement[];\n    let tabIndex = 0;\n    let pointIndex = 0;\n    let startTime: number | null = null;\n    let frame = 0;\n    const duration = 8000;\n\n    const applyState = () => {\n      const radio = document.getElementById(`uc-tab-${tabIndex + 1}`) as HTMLInputElement | null;\n      if (radio) radio.checked = true;\n      let activeMedia: string | null = null;\n      sets.forEach((set, setIndex) => {\n        cardsFor(set).forEach((card, cardIndex) => {\n          const active = setIndex === tabIndex && cardIndex === pointIndex;\n          card.classList.toggle(styles.ddsTabsCardActive, active);\n          const fill = card.querySelector<HTMLElement>(\".\" + styles.ddsTabsCardProgressFill);\n          if (fill) fill.style.transform = \"scaleX(0)\";\n          if (active) activeMedia = card.dataset.media ?? null;\n        });\n      });\n      media.forEach((item) => item.classList.toggle(styles.ddsTabsMediaActive, item.dataset.media === activeMedia));\n    };\n\n    const tick = (timestamp: number) => {\n      if (startTime === null) startTime = timestamp;\n      const progress = Math.min((timestamp - startTime) / duration, 1);\n      const activeSet = sets[tabIndex];\n      const activeCard = activeSet ? cardsFor(activeSet)[pointIndex] : undefined;\n      const fill = activeCard?.querySelector<HTMLElement>(\".\" + styles.ddsTabsCardProgressFill);\n      if (fill) fill.style.transform = `scaleX(${progress})`;\n      if (progress >= 1) {\n        pointIndex += 1;\n        if (pointIndex >= 4) { pointIndex = 0; tabIndex = (tabIndex + 1) % sets.length; }\n        applyState();\n        startTime = null;\n      }\n      frame = requestAnimationFrame(tick);\n    };\n\n    applyState();\n    frame = requestAnimationFrame(tick);\n    return () => cancelAnimationFrame(frame);\n  }, []);",
      )
      .replace("export default function UseCases() {\n  useEffect(() => {", "export default function UseCases() {\n  const [selectedTab, setSelectedTab] = useState(1);\n\n  useEffect(() => {")
      .replace("    let tabIndex = 0;", "    let tabIndex = selectedTab - 1;")
      .replace("      const radio = document.getElementById(`uc-tab-${tabIndex + 1}`) as HTMLInputElement | null;\n      if (radio) radio.checked = true;\n", "")
      .replace("        if (pointIndex >= 4) { pointIndex = 0; tabIndex = (tabIndex + 1) % sets.length; }\n        applyState();", "        if (pointIndex >= 4) { pointIndex = 0; tabIndex = (tabIndex + 1) % sets.length; setSelectedTab(tabIndex + 1); }\n        applyState();")
      .replace("  }, []);", "  }, [selectedTab]);")
      .replace('id="uc-tab-1" className={cx(styles.ddsTabsRadio)} checked />', 'id="uc-tab-1" className={cx(styles.ddsTabsRadio)} checked={selectedTab === 1} onChange={() => setSelectedTab(1)} />')
      .replace('id="uc-tab-2" className={cx(styles.ddsTabsRadio)} />', 'id="uc-tab-2" className={cx(styles.ddsTabsRadio)} checked={selectedTab === 2} onChange={() => setSelectedTab(2)} />')
      .replace('id="uc-tab-3" className={cx(styles.ddsTabsRadio)} />', 'id="uc-tab-3" className={cx(styles.ddsTabsRadio)} checked={selectedTab === 3} onChange={() => setSelectedTab(3)} />')
      .replace('id="uc-tab-4" className={cx(styles.ddsTabsRadio)} />', 'id="uc-tab-4" className={cx(styles.ddsTabsRadio)} checked={selectedTab === 4} onChange={() => setSelectedTab(4)} />')
      .replace('id="uc-tab-5" className={cx(styles.ddsTabsRadio)} />', 'id="uc-tab-5" className={cx(styles.ddsTabsRadio)} checked={selectedTab === 5} onChange={() => setSelectedTab(5)} />')
      .replace('className={cx(styles.ddsTabsCard, styles.ddsTabsCardActive)} data-media="tab2-item2"', 'className={cx(styles.ddsTabsCard)} data-media="tab2-item2"')
      .replace('className={cx(styles.ddsTabsCard)} data-media="tab1-item1"', 'className={cx(styles.ddsTabsCard, styles.ddsTabsCardActive)} data-media="tab1-item1"')
      .replace('className={cx(styles.ddsTabsMedia, styles.ddsTabsMediaTab2Item2, styles.ddsTabsMediaActive)} data-media="tab2-item2"', 'className={cx(styles.ddsTabsMedia, styles.ddsTabsMediaTab2Item2)} data-media="tab2-item2"')
      .replace('className={cx(styles.ddsTabsMedia, styles.ddsTabsMediaTab1Item1)} data-media="tab1-item1"', 'className={cx(styles.ddsTabsMedia, styles.ddsTabsMediaTab1Item1, styles.ddsTabsMediaActive)} data-media="tab1-item1"');
  }
  if (componentName !== "UseCases") {
    fs.writeFileSync(path.join(directory, `${componentName}.tsx`), componentSource, "utf8");
  }
  const classes = [...new Set(usedClasses.get(componentName))].map((name) => classMap.get(name));
  if (componentName !== "UseCases") {
    fs.writeFileSync(path.join(directory, `${componentName}.module.css`), classes.map((name) => `.${name} {\n  --${camelCase(componentName)}-module: initial;\n}`).join("\n\n") + "\n", "utf8");
  }
}

const copyLines = ["export const copy = {"];
copyLines.push("  Site: {");
copyLines.push(`    title: ${JSON.stringify("Снэпбилд — это платформа для создания маркетинговых материалов на основе дизайн-системы")},`);
copyLines.push(`    description: ${JSON.stringify("Подключите дизайн-систему к Снэпбилду, чтобы каждый участник команды мог создавать профессиональные материалы в фирменном стиле за минуты, а не дни.")},`);
copyLines.push("  },");
for (const componentName of componentNames) {
  copyLines.push(`  ${componentName}: {`);
  copy[componentName].forEach((value, index) => copyLines.push(`    text${index}: ${JSON.stringify(value)},`));
  copyLines.push("  },");
}
copyLines.push("} as const;", "");
fs.mkdirSync(path.join(root, "src", "content"), { recursive: true });
fs.writeFileSync(path.join(root, "src", "content", "strings.ts"), copyLines.join("\n"), "utf8");

const cssParts = [];
const assetDirectory = path.join(sourceDir, htmlFile.replace(/\.html$/, "_files"));
const resourcePattern = /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+\.css)["'][^>]*>|<style\b[^>]*>([\s\S]*?)<\/style>/gi;
for (const match of html.matchAll(resourcePattern)) {
  if (match[1]) {
    const filename = path.basename(match[1]);
    const file = path.join(assetDirectory, filename);
    if (fs.existsSync(file)) cssParts.push(fs.readFileSync(file, "utf8"));
  } else if (match[2]) cssParts.push(match[2]);
}

let css = cssParts.join("\n\n");
for (const [original, camel] of [...classMap.entries()].sort((a, b) => b[0].length - a[0].length)) {
  css = css.replaceAll(`.${original}`, `.${camel}`);
}
// The exported large-screen stylesheet contains two malformed generated logo
// fragments (bare declarations inside a media query). The valid logo rules
// from overrides.css are already included immediately before it.
css = css.replace(
  /(\/\* Keep one static, contained logo group outside the mobile marquee layout\. \*\/)\s*@media \(min-width: 768px\) \{\s*width: 100%;\s*max-width: 100%;\s*\}\s*(#header)/g,
  "$1\n$2",
);
css = css.replace(/url\(["']?\.\.\/files\/([^"')]+)["']?\)/g, "url('/fonts/$1')");

const stylesheet = postcss.parse(css);
stylesheet.walkRules((rule) => {
  if (!rule.selector) return;
  rule.selector = selectorParser((selectors) => {
    selectors.walkClasses((classNode) => {
      classNode.value = camelCase(classNode.value);
    });
  }).processSync(rule.selector);
});

const isInsideKeyframes = (rule) => {
  let parent = rule.parent;
  while (parent) {
    if (parent.type === "atrule" && /keyframes$/i.test(parent.name)) return true;
    parent = parent.parent;
  }
  return false;
};

const removeEmptyContainers = (sheet) => {
  let removed;
  do {
    removed = false;
    sheet.walkAtRules((atRule) => {
      if (Array.isArray(atRule.nodes) && atRule.nodes.length === 0) {
        atRule.remove();
        removed = true;
      }
    });
  } while (removed);
};

const isNegatedClass = (classNode) => {
  let parent = classNode.parent;
  while (parent) {
    if (parent.type === "pseudo" && parent.value === ":not") return true;
    parent = parent.parent;
  }
  return false;
};

const globalizeIds = (selector) => selectorParser((selectors) => {
  selectors.walkIds((idNode) => {
    idNode.replaceWith(selectorParser.pseudo({
      value: ":global",
      nodes: [selectorParser.selector({ nodes: [idNode.clone()] })],
    }));
  });
}).processSync(selector);

const componentOverrides = {
  Header: `
/* Persistent compact navigation requested for the final page. */
:global(#header).ddsHeader {
  position: sticky;
  top: 0;
  z-index: 100;
  height: 0;
  /* Body gap applies between flex items; the source header is absolute and
     therefore contributes no space before the hero. */
  margin-bottom: -1rem;
  overflow: visible;
  display: flow-root;
}
:global(#header) .ddsMainDemo {
  display: inline-flex;
  min-height: 0;
  padding: 10px 20px;
  border-radius: 12px;
}
@media (max-width: 1023px) {
  :global(#header) .ddsMainNav,
  :global(#header) .ddsMainBurger,
  :global(#header) .ddsMainMenu { display: none !important; }
}
@media (max-width: 767px) {
  :global(#header) .ddsMainBar {
    width: calc(100% - 24px);
    min-height: 50px;
    margin: 12px auto;
    padding: 7px 9px 7px 14px;
  }
  :global(#header) .ddsMainLogo { width: auto; }
  :global(#header) .ddsMainLogo img { width: auto; height: 18px; }
  :global(#header) .ddsMainDemo {
    padding: 8px 14px;
    border-radius: 11px;
    font-size: 12px;
  }
}
`,
  Logos: `
/* Preserved from the source CMS layout: it fixes the mobile text wrapping. */
:global(#logos) {
  margin-top: 32px;
}
@media (max-width: 767px) {
  :global(#logos) [data-cms-key="logos.eyebrow"] {
    width: calc(259 / 3.75 * 1vw);
    height: calc(40 / 3.75 * 1vw);
  }
  :global(#logos) {
    margin-top: calc(16 / 3.75 * 1vw);
    align-items: center;
  }
}
@media (min-width: 1440px) and (max-width: 2559.98px) {
  :global(#logos) {
    margin-top: calc(32 / 14.4 * 1vw);
  }
}
@media (min-width: 2560px) {
  :global(#logos) {
    margin-top: 56.889px;
  }
}
`,
  UseCases: `
/* Keep the section's outer spacing independent from the inner tabs shell. */
:global(#use-cases) {
  padding-top: calc(32 / 14.4 * 1vw);
  padding-bottom: calc(128 / 14.4 * 1vw);
}
@media (min-width: 1440px) and (max-width: 2559.98px) {
  :global(#use-cases) {
    padding-inline: calc(40 / 14.4 * 1vw);
  }
}
@media (min-width: 2560px) {
  :global(#use-cases) {
    padding-inline: 71.111px;
    padding-top: 56.889px;
    padding-bottom: 227.556px;
  }
}
@media (min-width: 768px) and (max-width: 1439.98px) {
  :global(#use-cases) {
    padding-inline: 16px;
  }
}
@media (max-width: 1023px) {
  :global(#use-cases) {
    padding-top: calc(32 / 8.1 * 1vw);
    padding-bottom: calc(80 / 8.1 * 1vw);
  }
}
@media (max-width: 767px) {
  :global(#use-cases) {
    padding-inline: calc(16 / 3.75 * 1vw);
    padding-top: calc(32 / 3.75 * 1vw);
    padding-bottom: calc(56 / 3.75 * 1vw);
  }
}
/* The source keeps the title and tab buttons in a vertical stack. The
   generated module contains responsive base rules as well, so restate this
   final geometry here to prevent desktop rules from moving the buttons beside
   the heading. */
:global(#use-cases) .ddsTabsHeader {
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
}
:global(#use-cases) .ddsTabsGroup {
  align-self: flex-start;
  margin-left: 0;
}
`,
};

for (const componentName of componentNames) {
  const relevantClasses = new Set(usedClasses.get(componentName).map((name) => classMap.get(name)));
  const componentSheet = stylesheet.clone();
  componentSheet.walkRules((rule) => {
    if (!rule.selector || isInsideKeyframes(rule)) return;
    const selector = selectorParser((selectors) => {
      selectors.each((branch) => {
        let isRelevant = false;
        branch.walkClasses((classNode) => {
          if (relevantClasses.has(classNode.value) && !isNegatedClass(classNode)) isRelevant = true;
        });
        if (!isRelevant) branch.remove();
      });
    }).processSync(rule.selector);
    if (!selector.trim()) rule.remove();
    else rule.selector = globalizeIds(selector);
  });
  removeEmptyContainers(componentSheet);
  const tokens = [...relevantClasses]
    .map((name) => `.${name} { --${camelCase(componentName)}-module: initial; }`)
    .join("\n");
  const directory = path.join(root, "src", "components", componentName);
  if (componentName !== "UseCases") {
    fs.writeFileSync(
      path.join(directory, `${componentName}.module.css`),
      `${componentSheet.toString()}\n${tokens}\n${componentOverrides[componentName] || ""}`,
      "utf8",
    );
  }
}

const globalSheet = stylesheet.clone();
globalSheet.walkRules((rule) => {
  if (!rule.selector || isInsideKeyframes(rule)) return;
  let hasClass = false;
  selectorParser((selectors) => selectors.walkClasses((classNode) => {
    if (!isNegatedClass(classNode)) hasClass = true;
  })).processSync(rule.selector);
  if (hasClass) rule.remove();
});
removeEmptyContainers(globalSheet);
fs.writeFileSync(path.join(root, "app", "source.css"), globalSheet.toString(), "utf8");

console.log(`Generated ${componentNames.length} components, ${classMap.size} class mappings and ${Object.values(copy).flat().length} strings.`);
