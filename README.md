# Field Marks

[![npm](https://img.shields.io/npm/v/field-marks)](https://www.npmjs.com/package/field-marks)
[![jsDelivr hits](https://img.shields.io/jsdelivr/npm/hm/field-marks)](https://www.jsdelivr.com/package/npm/field-marks)
[![release](https://github.com/a-goodarzi/field-marks/actions/workflows/release.yml/badge.svg)](https://github.com/a-goodarzi/field-marks/actions/workflows/release.yml)
[![tests](https://github.com/a-goodarzi/field-marks/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/a-goodarzi/field-marks/actions/workflows/test.yml)
[![style.css gzip](https://img.badgesize.io/https://cdn.jsdelivr.net/npm/field-marks@2/style.min.css?compression=gzip&label=style.css%20gzip)](https://cdn.jsdelivr.net/npm/field-marks@2/style.min.css)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)](package.json)
[![license](https://img.shields.io/npm/l/field-marks)](LICENSE)

A CSS design system with no framework and only optional JavaScript. Every colour, size, radius and motion
value is a named token, so people and agents can build matching UI without guessing.

**[Live demo](https://a-goodarzi.github.io/field-marks/)** · [Design guide](DESIGN.md) · [Changelog](CHANGELOG.md)

![Three screens built with Field Marks, each in light and dark](docs/preview.png)

## Contents

- [Quick start](#quick-start)
- [Install](#install)
- [What you get](#what-you-get)
- [Customise](#customise)
- [For agents](#for-agents)
- [Versions](#versions)
- [Contributing](#contributing)
- [Licenses](#licenses)

## Quick start

No install and no build step. Save this as an HTML file and open it:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/field-marks@2/vendor/icons.min.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/field-marks@2/tokens.min.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/field-marks@2/style.min.css">
  <script src="https://cdn.jsdelivr.net/npm/field-marks@2/field-marks.min.js" defer></script>
</head>
<body>
  <main class="stack">
    <div class="hero"><small>Current total</small><div class="value num">148</div></div>
    <button class="btn primary">Add <i class="ph ph-plus"></i></button>
  </main>
</body>
</html>
```

`@2` serves the newest 2.x release. In production, pin an exact version such as `@2.2.0`.

## Install

```sh
npm install field-marks
# or
yarn add field-marks
```

```html
<link rel="stylesheet" href="node_modules/field-marks/vendor/icons.min.css">
<link rel="stylesheet" href="node_modules/field-marks/tokens.min.css">
<link rel="stylesheet" href="node_modules/field-marks/style.min.css">
<script src="node_modules/field-marks/field-marks.min.js" defer></script>
```

- `field-marks.js` is optional. It runs dialogs, toasts, toggles and segmented controls from HTML
  attributes. See [Behaviour](DESIGN.md#behaviour).
- Link `tokens.css` before `style.css`.
- Keep `vendor/` next to them. The stylesheets load fonts and icons by relative path.
- Every file also ships unminified. Drop `.min` to read it.
- Without npm, copy `tokens.css`, `style.css`, `field-marks.js` and `vendor/` from the published package into your project.

## What you get

| | |
|---|---|
| **Components** | buttons, chips, tags, cards, hero, stats, rows, inputs, checkbox, radio, switch, slider, file, segmented control, dialog and bottom sheet, toast, banner, FAB, tab bar and sidebar, meter, scale, table, skeleton, progress bar, breadcrumbs, pagination, dropdown menu, tooltip, app bar, panels, fold, stat rows, select, avatar, thumbnail, spinner, steps, advice, rendered Markdown, search field, number stepper, avatar group, accordion, empty state, carousel, side drawer, autocomplete, date and time fields |
| **Animations** | `.anim-` fade, rise, drop, slide, slide-end, zoom, flip, blur, pop, shake, swing, wiggle, pulse, bounce, float, beat, blink, spin, shimmer, with speed, delay, repeat, easing and stagger controls |
| **Themes** | light, dark and 12 accents |
| **Type** | Figtree and Bricolage Grotesque, Vazirmatn and Estedad for Farsi |
| **Icons** | the full [Phosphor](https://phosphoricons.com) set, regular and fill |
| **Accessibility** | 44px touch targets, visible focus, reduced motion, right to left |

The [live demo](https://a-goodarzi.github.io/field-marks/) has a copyable code block for each element.
The package is CSS only: you write the HTML and any behaviour.

## Customise

Set an attribute on `<html>`. Leave it off to get the default.

| Attribute | Values | Default |
|---|---|---|
| `data-theme` | `light`, `dark` | follows the device |
| `data-accent` | `ocean`, `forest`, `teal`, `violet`, `indigo`, `rose`, `slate`, `navy`, `plum`, `gold`, `crimson` | Ember |
| `data-radius` | `1` (square) to `8` (round) | `5` |
| `data-nav` | `top`, `left`, `right` | bottom bar, sidebar on wide screens |
| `data-float` | no value | off |
| `dir`, `lang` | `rtl`, `fa` | left to right |

![The 12 accent themes](docs/themes.png)

To change a value for your own project, override its token:

```css
:root { --tap: 3rem; }
```

## For agents

Point your agent at [`AGENTS.md`](AGENTS.md) before it writes UI. It covers checking the installed
version, reading the changelog, and what to do when the system is missing something. A line like this in
your project's instructions is enough:

> This project's UI follows the field-marks design system. Read `node_modules/field-marks/AGENTS.md`
> before any UI work.

## Versions

Releases follow [semantic versioning](https://semver.org): `fix` is a patch, `feat` is minor, and a
breaking change is major. See the [releases](https://github.com/a-goodarzi/field-marks/releases).

| To get | Use |
|---|---|
| the latest release | `npm install field-marks` |
| one exact version | `npm install field-marks@2.2.0` |
| a tag straight from GitHub | `npm install github:a-goodarzi/field-marks#v2.2.0` |

## Contributing

```sh
npm install
npm run build
python3 -m http.server
```

Fonts, icons and minified files are generated by the build and are not committed. Open the local server
to see the demo.

The browser tests run on every pull request, in Chromium, Firefox and WebKit (Safari's engine). To run
them here:

```sh
npx playwright install chromium
npm test
```

`BROWSER=firefox` or `BROWSER=webkit` picks another engine, and `MIN=1` tests the minified files.

- Open a pull request. Do not push to `main`.
- Use [Conventional Commits](https://www.conventionalcommits.org). They decide the next version.
- A new feature needs a demo on the site, a section in `DESIGN.md` and a code example.
- If you find a gap while using the system, fix it here instead of overriding it in your project.

### Releasing

[release-please](https://github.com/googleapis/release-please) keeps a release pull request open.
Merging it tags the version, publishes to npm through
[Trusted Publishing](https://docs.npmjs.com/trusted-publishers) from `release.yml`, then deploys the
demo site.

## Licenses

The CSS is [MIT](LICENSE). Fonts and icons come from their own packages and keep their licenses:

| What | Package | License |
|---|---|---|
| Figtree | [`@fontsource-variable/figtree`](https://fontsource.org/fonts/figtree) | OFL-1.1 |
| Bricolage Grotesque | [`@fontsource-variable/bricolage-grotesque`](https://fontsource.org/fonts/bricolage-grotesque) | OFL-1.1 |
| Vazirmatn | [`@fontsource-variable/vazirmatn`](https://fontsource.org/fonts/vazirmatn) | OFL-1.1 |
| Estedad | [`@fontsource-variable/estedad`](https://fontsource.org/fonts/estedad) | OFL-1.1 |
| Phosphor icons | [`@phosphor-icons/web`](https://phosphoricons.com) | MIT |
