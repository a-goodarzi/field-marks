# Field Marks

A design system built so any agent or developer can build matching UI without guessing values: every
colour, size, radius and motion value is a named token, not a one-off pick. Warm neutral palette, one
type scale, pills for anything tappable, rounded tiles for anything read as a surface.

`DESIGN.md` is the full write-up (identity, colour/type/spacing derivation, every component, rules);
`tokens.css` and `style.css` are the real, working source — not a rewrite — so anything built from
the doc alone will already match pixel-for-pixel. **This site itself (`index.html`) is the living
reference** — every component on it is real `style.css`/`tokens.css`, including the fixed-position
ones (the nav bar genuinely switches between a bottom bar and a left sidebar at 60rem wide, the FAB,
a triggered dialog and toast), nothing reproduced or approximated.

**If you're an agent:** read `AGENTS.md` before doing any UI work in a project that depends on this
package — it covers checking for and pulling updates first, and what to do if you find a gap in the
system itself.

## Install

```sh
npm install field-marks
```

```html
<link rel="stylesheet" href="node_modules/field-marks/tokens.css">
<link rel="stylesheet" href="node_modules/field-marks/style.css">
```

(Point your bundler/static-copy step at `node_modules/field-marks/vendor/` too — both CSS files
`url()`-reference it as a relative sibling path, so keep it alongside them however your build serves
these three. The published npm package already has real font/icon files in `vendor/` — the fetch step
below is only needed when working in *this* repo, not when installing it as a dependency.)

Without npm, copy `tokens.css`, `style.css` and `vendor/` directly into the project, keeping them
siblings, and link them the same way.

## Working in this repo

The actual font and icon files aren't committed to git — `npm install` pulls them in as regular npm
packages (Fontsource, Phosphor — see Licenses below), and `npm run build` (also runs automatically
before `npm pack`/`npm publish` via `prepack`) copies the specific font weights this system uses, and
the complete Phosphor icon set, into `vendor/`, generating `vendor/fonts.generated.css` (which
`tokens.css` imports) and `vendor/icons.css`. Run `npm install && npm run build` once before opening
`index.html` locally.

## Setup

1. Link `tokens.css` before `style.css` in `<head>`.
2. `color-scheme: light dark` is already set on `:root` in `tokens.css` — dark mode follows the OS
   automatically, no toggle needed, unless the project wants a manual override (see DESIGN.md →
   "Appearance").
3. For Farsi/RTL support, set `document.documentElement.lang` / `.dir` — see DESIGN.md →
   "Translation (Farsi) and RTL". If a project doesn't need Farsi, the `@fontsource-variable/vazirmatn`
   and `@fontsource-variable/estedad` entries can be dropped from `package.json`'s devDependencies and
   `FONTS` in `scripts/build-fonts.mjs`, and the `html[lang="fa"]` rule removed from `tokens.css`.

## What's not included

- Any third-party widget (date pickers, etc.) — recolour them through these tokens rather than
  introducing new raw values; see DESIGN.md's flatpickr note for the pattern.
- Component markup/JS (tabs, dialogs, a tour, i18n machinery) — `style.css` has the component CSS,
  but each project writes its own HTML/JS structure per DESIGN.md's component inventory.
- Any one app's own brand icons/identity assets — bring your own.

## Updating a project that depends on this

Read `AGENTS.md`. In short: check the installed version against the latest release, update first,
read every `CHANGELOG.md` entry in between, then write new UI — never patch around a design-system
gap locally. If you hit a real gap, fix it here (branch + PR), release it, then pull the update.

## Licenses

MIT (`LICENSE`) for the CSS itself. Fonts and icons aren't vendored in this repo — they come from
their own npm packages at build time, and keep those packages' licenses:

| What | Package | License |
|---|---|---|
| Figtree | [`@fontsource-variable/figtree`](https://fontsource.org/fonts/figtree) | OFL-1.1 |
| Bricolage Grotesque | [`@fontsource-variable/bricolage-grotesque`](https://fontsource.org/fonts/bricolage-grotesque) | OFL-1.1 |
| Vazirmatn | [`@fontsource-variable/vazirmatn`](https://fontsource.org/fonts/vazirmatn) | OFL-1.1 |
| Estedad | [`@fontsource-variable/estedad`](https://fontsource.org/fonts/estedad) | OFL-1.1 |
| Phosphor icons | [`@phosphor-icons/web`](https://phosphoricons.com) | MIT |
