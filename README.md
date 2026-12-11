<h1 align="center">Outline Flags Icons</h1>

<p align="center">
  <strong>250 minimal outline flag icons for every country and territory.</strong><br>
  Pure SVG · inherits your text color · scales with font size · MIT licensed
</p>

<p align="center">
  <a href="https://urielmarshall.github.io/outline-flags-icons/"><strong>Browse all flags →</strong></a>
</p>

<p align="center">
  <img src=".github/preview.png" alt="Outline Flags Icons preview" width="760">
</p>

<p align="center">
  <img alt="Flags" src="https://img.shields.io/badge/flags-250-1c1917">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-1c1917">
  <a href="https://www.jsdelivr.com/package/gh/urielmarshall/outline-flags-icons"><img alt="jsDelivr" src="https://data.jsdelivr.com/v1/package/gh/urielmarshall/outline-flags-icons/badge"></a>
</p>

---

## Why outline flags?

Full-color flags are loud. These are drawn like the rest of your icon set: one stroke weight, rounded corners, a 24×24 grid. They sit naturally next to icons from Lucide, Feather, Tabler or Iconsax, and they take on whatever color you give them, so they work in light mode, dark mode, buttons, menus and selects.

## Quick start

Add one stylesheet, then use a class. That's it.

```html
<link rel="stylesheet"
      href="https://cdn.jsdelivr.net/gh/urielmarshall/outline-flags-icons@main/css/outline-flags-icons.min.css">

<span class="ofi ofi-br"></span>   <!-- Brazil -->
<span class="ofi ofi-jp"></span>   <!-- Japan -->
```

The class is `ofi` plus `ofi-` and the country's lowercase **ISO 3166-1 alpha-2** code (`us`, `de`, `pt`, …). The full list is on the [demo page](https://urielmarshall.github.io/outline-flags-icons/) and in [`country.json`](country.json).

> **Tip:** for production, pin a version instead of `@main`, e.g. `@v1.0.0`.

## Color and size

Icons use `currentColor` and are `1em` wide, so you style them like text:

```html
<span class="ofi ofi-fr" style="color: #2563eb; font-size: 32px"></span>
```

```css
.language-menu .ofi { color: var(--text-muted); font-size: 20px; }
.language-menu a:hover .ofi { color: var(--brand); }
```

Size helpers are included: `ofi-2x`, `ofi-3x`, `ofi-4x`, `ofi-5x`.

## Ways to use it

### 1. CSS classes (easiest)

Shown above. Works in any HTML page or framework.

### 2. Inline SVG (full control)

Copy any file from [`flags/`](flags) straight into your markup. Because the stroke is `currentColor`, it follows the parent's color.

```html
<button>
  <svg ...contents of flags/it.svg...></svg>
  Italiano
</button>
```

On the [demo page](https://urielmarshall.github.io/outline-flags-icons/), tick **Copy SVG** and click a flag to copy its markup.

### 3. SVG sprite

One request for all flags:

```html
<svg width="24" height="24">
  <use href="https://your-site.com/sprite/outline-flags-icons.svg#ofi-ca"></use>
</svg>
```

Host [`sprite/outline-flags-icons.svg`](sprite/outline-flags-icons.svg) on your own domain (browsers block cross-origin `<use>`).

### 4. `<img>` tag

```html
<img src="https://cdn.jsdelivr.net/gh/urielmarshall/outline-flags-icons@main/flags/de.svg" width="24" alt="Germany">
```

Images can't inherit CSS color, so they render in the default black. Use options 1 to 3 if you need to recolor.

### 5. npm / bundlers

```bash
npm install github:urielmarshall/outline-flags-icons
```

```js
import "outline-flags-icons/css/outline-flags-icons.min.css";
```

React example:

```jsx
const Flag = ({ code, ...props }) => (
  <span className={`ofi ofi-${code.toLowerCase()}`} aria-hidden="true" {...props} />
);

<Flag code="BR" style={{ fontSize: 24, color: "teal" }} />
```

## Country data

[`country.json`](country.json) lists every flag with its name, capital and continent, which is handy for building country pickers:

```json
{ "code": "br", "name": "Brazil", "capital": "Brasília", "continent": "South America", "iso": true, "flag": "flags/br.svg" }
```

`iso: false` marks the few codes that are not official ISO 3166-1 entries (e.g. `xk` Kosovo).

## Accessibility

Flags are decorative by default. Hide them from screen readers and keep a text label next to them:

```html
<span class="ofi ofi-es" aria-hidden="true"></span> Español
```

If a flag stands alone, give it a label: `<span class="ofi ofi-es" role="img" aria-label="Spain"></span>`.

## Browser support

The CSS classes use `mask`, supported by all current browsers (Chrome, Edge, Firefox, Safari, iOS and Android). Inline SVG and `<img>` work everywhere.

## Project structure

```
flags/          250 individual SVGs (24×24, stroke = currentColor)
css/            outline-flags-icons.css / .min.css
sprite/         outline-flags-icons.svg (<symbol id="ofi-xx">)
country.json    names, capitals, continents
scripts/        build script for css/ and sprite/
index.html      demo page (GitHub Pages)
```

## Contributing

Found a flag that could be drawn better, or one that's missing? Issues and pull requests are welcome.

1. Add or edit an SVG in `flags/` using the same 24×24 grid, `stroke-width="1.5"`, rounded caps and `currentColor`.
2. Run `npm run build` to regenerate `css/` and `sprite/` (no dependencies needed).
3. Open a pull request.

## License

[MIT](LICENSE): free for personal and commercial use. Attribution is appreciated but not required.

Country names and metadata in `country.json` come from [flag-icons](https://github.com/lipis/flag-icons) (MIT).
