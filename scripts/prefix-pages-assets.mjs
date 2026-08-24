import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

if (!basePath) process.exit(0);

async function listCssFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? listCssFiles(path) : entry.name.endsWith(".css") ? [path] : [];
  }));
  return files.flat();
}

for (const file of await listCssFiles("out")) {
  const css = await readFile(file, "utf8");
  // Next may minify `url("/fonts/…")` to `url(/fonts/…)`, so the quote is
  // optional in the exported CSS.  Handle both forms for GitHub Pages.
  const prefixed = css.replace(/url\((['"]?)\/(fonts|images)\//g, `url($1${basePath}/$2/`);
  if (prefixed !== css) await writeFile(file, prefixed);
}
