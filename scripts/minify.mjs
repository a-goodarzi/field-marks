#!/usr/bin/env node
// Writes a minified copy beside each stylesheet and script the package ships. Run after build-fonts.mjs, which
// generates the two vendor files.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { transformSync } from "esbuild";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

for (const file of ["tokens.css", "style.css", "vendor/icons.css", "vendor/fonts.generated.css"]) {
  let css = readFileSync(join(root, file), "utf8");
  // the minified tokens must pull in the minified fonts, not the readable ones
  if (file === "tokens.css") css = css.replace("vendor/fonts.generated.css", "vendor/fonts.generated.min.css");
  const { code } = transformSync(css, { loader: "css", minify: true, legalComments: "none" });
  writeFileSync(join(root, file.replace(/\.css$/, ".min.css")), code);
}

const script = transformSync(readFileSync(join(root, "field-marks.js"), "utf8"), { loader: "js", minify: true, legalComments: "none" });
writeFileSync(join(root, "field-marks.min.js"), script.code);

console.log("Built the minified files.");
