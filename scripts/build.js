#!/usr/bin/env node
/**
 * Builds the distributable files from /flags:
 *   css/outline-flags-icons.css       readable stylesheet
 *   css/outline-flags-icons.min.css   minified stylesheet
 *   sprite/outline-flags-icons.svg    SVG <symbol> sprite
 *
 * Run: npm run build   (no dependencies needed)
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const flagsDir = path.join(root, "flags");
const pkg = require(path.join(root, "package.json"));

const codes = fs
  .readdirSync(flagsDir)
  .filter((f) => f.endsWith(".svg"))
  .map((f) => f.slice(0, -4))
  .sort();

const banner = `/*! ${pkg.name} v${pkg.version} | ${pkg.license} License | ${pkg.homepage} */`;

// ---------- CSS ----------
const base = `.ofi {
  display: inline-block;
  width: 1em;
  height: 1em;
  line-height: 1;
  vertical-align: -0.125em;
  background-color: currentColor;
  -webkit-mask: var(--ofi-icon) no-repeat center / contain;
  mask: var(--ofi-icon) no-repeat center / contain;
}
.ofi-2x { font-size: 2em; }
.ofi-3x { font-size: 3em; }
.ofi-4x { font-size: 4em; }
.ofi-5x { font-size: 5em; }
`;

const rules = codes
  .map((c) => `.ofi-${c} { --ofi-icon: url(../flags/${c}.svg); }`)
  .join("\n");

const css = `${banner}\n${base}\n${rules}\n`;
const minCss =
  banner +
  "\n" +
  (base + rules)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim() +
  "\n";

fs.mkdirSync(path.join(root, "css"), { recursive: true });
fs.writeFileSync(path.join(root, "css/outline-flags-icons.css"), css);
fs.writeFileSync(path.join(root, "css/outline-flags-icons.min.css"), minCss);

// ---------- Sprite ----------
const symbols = codes.map((c) => {
  const svg = fs.readFileSync(path.join(flagsDir, `${c}.svg`), "utf8");
  const open = svg.match(/<svg([^>]*)>/);
  const attrs = open[1]
    .replace(/\s(width|height|xmlns(:\w+)?)="[^"]*"/g, "")
    .trim();
  const inner = svg
    .slice(open.index + open[0].length, svg.lastIndexOf("</svg>"))
    .replace(/\n\s*/g, "");
  return `<symbol id="ofi-${c}" ${attrs}>${inner}</symbol>`;
});

fs.mkdirSync(path.join(root, "sprite"), { recursive: true });
fs.writeFileSync(
  path.join(root, "sprite/outline-flags-icons.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute">\n${symbols.join("\n")}\n</svg>\n`
);

console.log(`Built ${codes.length} flags → css/, sprite/`);
