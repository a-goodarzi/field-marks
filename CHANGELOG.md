# Changelog

All notable changes to this design system are listed here. An agent updating a project's copy of
`field-marks` should read every entry between the project's current version and the new one before
writing any UI — a token's value, a component's markup, or a stated rule may have changed.

Versions are tagged on GitHub (`vX.Y.Z`) and published as [GitHub Releases](https://github.com/a-goodarzi/field-marks/releases).
See README.md → Versioning for how to pin one.

## [1.1.2](https://github.com/a-goodarzi/field-marks/compare/v1.1.1...v1.1.2) (2027-01-01)


### Bug Fixes

* keep large avatars round and the floating menu a capsule ([#20](https://github.com/a-goodarzi/field-marks/issues/20)) ([d5f2005](https://github.com/a-goodarzi/field-marks/commit/d5f200539784b462c1a40fba5d646b684ed595cb6d9820c4cfbc82af377df5e6))
* **site:** restore snippets, spacing and alignment ([#21](https://github.com/a-goodarzi/field-marks/issues/21)) ([058e3b7](https://github.com/a-goodarzi/field-marks/commit/058e3b7d9e40e65c3620dc8492264d6750a5fcc7ffc61cda71f25052f1fe6ca0))

## [1.1.1](https://github.com/a-goodarzi/field-marks/compare/v1.1.0...v1.1.1) (2027-01-01)


### Bug Fixes

* document the icon stylesheet in the install steps ([#18](https://github.com/a-goodarzi/field-marks/issues/18)) ([403813d](https://github.com/a-goodarzi/field-marks/commit/403813d4cb61b97c49e8841bf91f00a7e445088ecd1ef89e8355f361b88dd570))
* separate danger from the accent and meet contrast ([#19](https://github.com/a-goodarzi/field-marks/issues/19)) ([6cc3176](https://github.com/a-goodarzi/field-marks/commit/6cc317677a13a13cdf9d053c193024893d43ab3fce7339b54ac6b11b17454956))

## [1.1.0](https://github.com/a-goodarzi/field-marks/compare/v1.0.0...v1.1.0) (2027-01-01)


### Features

* **site:** live version badge, live-updating code snippets, yarn command ([0cbc2c8](https://github.com/a-goodarzi/field-marks/commit/0cbc2c892f3c4796ed08b78fdf5ffe88b633f282a4fa4427237c5a04038d339a))
* **site:** live version badge, live-updating code snippets, yarn command ([c3b8358](https://github.com/a-goodarzi/field-marks/commit/c3b8358ea8c7d7d058cb26f778ac4aaf464503be3cf93cd61cdeb1a0e3fc9370))


### Bug Fixes

* **site:** make pills part of the radius scale, fix layout bugs, add code snippets everywhere ([38d1a61](https://github.com/a-goodarzi/field-marks/commit/38d1a611e172f7f621fed3330a29bb19ae532fdd6c19f8a05536a22fe9b58c04))
* **site:** pills follow global radius, layout fixes, code everywhere, Global configuration rename ([3132a40](https://github.com/a-goodarzi/field-marks/commit/3132a40e2f62580c5cfec6dee885d802bc129466d777e303fc664f9af2a78258))

## 1.0.0 (2027-01-01)


### Features

* **release:** set up tagged releases with GitHub Release + npm publish automation ([185bba5](https://github.com/a-goodarzi/field-marks/commit/185bba58c7c38d1a50444e2ecb5fecef34ab14564abbd0e09d694b3ed8ef8901))
* **release:** switch to release-please + npm Trusted Publishing ([5b10418](https://github.com/a-goodarzi/field-marks/commit/5b1041824a81366230a5a76031964e77303f1911407115ddc77d40e9caa95535))
* **release:** switch to release-please + npm Trusted Publishing ([b105772](https://github.com/a-goodarzi/field-marks/commit/b105772fc1b93ceff600c072b2ef76d91b0e1ecfc1243ea27adee5954024f399))
* **site:** add a live Customize panel (theme, accent, radius) and fix preview centering ([45a8440](https://github.com/a-goodarzi/field-marks/commit/45a84401eac3a7da99d9c4441f687e2a64df820100ae5f72acba3fa9454a19a5))
* **site:** live Customize panel + preview centering fix + CDN install docs ([2934a6b](https://github.com/a-goodarzi/field-marks/commit/2934a6b87f369ed6051b699e674a5625e33559133f21a5e3c3497b1cafca4709))


### Bug Fixes

* **release:** move NPM_TOKEN secret out of step if: into job env ([52b7721](https://github.com/a-goodarzi/field-marks/commit/52b7721df19f863d3140abb21fe33faf436efb8ad2e8cdec6f8687f63287c855))
* **site:** page-wide horizontal scroll and preview iframe overflow on mobile ([7356f4b](https://github.com/a-goodarzi/field-marks/commit/7356f4b05ac2fcdae90d13fea95ba0e991f12e11634b90a1cc54d904ce48e1fb))

## 1.0.0 — 2027-01-01

First release.

- `tokens.css`: full colour system — warm neutrals, a six-hue signal palette (both as `light-dark()`
  OKLCH pairs), and 12 interchangeable accent themes (`ocean`, `forest`, `teal`, `violet`, `indigo`,
  `rose`, `slate`, `navy`, `plum`, `gold`, `crimson`, plus the Ember default), switched live with
  `html[data-accent="..."]` — only the one "action" hue moves, every signal colour and neutral stays
  put. Two-face type scale (Figtree / Bricolage Grotesque, Vazirmatn / Estedad for Farsi). 4px spacing
  scale. An 8-step tile radius ladder (`--r-1`…`--r-8`, with `--r-s`/`--r-m`/`--r-l` as aliases onto
  specific steps), with a live `--radius-scale` multiplier switched via `html[data-radius="1".."8"]`
  — pills (`--r-full`) are deliberately excluded, a separate "press here" shape language, not a point
  on the roundness dial. Warm-ink shadow scale. Three-speed/three-easing motion scale.
- `style.css`: every component in `DESIGN.md`'s inventory (buttons, icon buttons, chips, tags, cards,
  the hero, stat tiles, inputs, the segmented control, dialogs/sheets, the toast, the tab bar — with
  forced `top`/`left`/`right` placement and a floating-capsule look available via `data-nav`/
  `data-float` — the FAB, the meter, the BMI-style scale), each built only from the tokens above.
  Full RTL support: logical properties throughout, plus a mirrored "forward" chevron and a Farsi
  typeface switch under `html[dir="rtl"]`/`html[lang="fa"]`.
- `vendor/`: self-hosted Figtree, Bricolage Grotesque, Vazirmatn, Estedad (OFL) and the complete
  Phosphor icon set, both weights (MIT) — no CDN, no runtime font loading from a third party. The
  files aren't kept in this repo's git history; `scripts/build-fonts.mjs` pulls them from their own
  npm packages (Fontsource, Phosphor) at build time, so there's one canonical upstream source per
  font/icon set instead of a copy of the binary and its license text living here too. A published
  release already has everything baked in — installing this package needs no build step or network
  access of its own.
- `DESIGN.md`: the full write-up — identity, every scale's derivation (colour, type, spacing, radius,
  motion), the complete component inventory, the "read at a glance" content rules, and the Farsi/RTL
  conventions. Every live-switchable mechanism (`data-theme`, `data-nav`/`data-float`, `data-radius`,
  `data-accent`) has a concrete "how to use it" snippet, not just prose.
- `AGENTS.md`: instructions for an agent working in a project that depends on this package — check
  for and pull updates before starting UI work, fix issues here first (branch + PR) rather than
  patching around them locally.
- `index.html` + a GitHub Pages deploy workflow (`.github/workflows/pages.yml`): the site is the
  living component reference — every section uses the real, unmodified component, including the
  fixed-position ones (the nav bar genuinely switches between a bottom bar and a left sidebar at
  60rem; the FAB, a triggered dialog and toast are functional, not static mockups). Mechanisms keyed
  to `<html>` itself (menu placement, RTL, radius, accent themes) are demonstrated with real,
  independent `<iframe>` instances since a scoped wrapper `<div>` can't trigger them. Light and dark
  are shown side by side, forced per panel, rather than as an in-page toggle — switching themes is a
  feature DESIGN.md's "Appearance" section gives to a consuming app, not something this site
  reimplements. Sample content throughout is domain-generic.
