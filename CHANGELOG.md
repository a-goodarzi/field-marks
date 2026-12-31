# Changelog

All notable changes to this design system are listed here. An agent updating a project's copy of
`field-marks` should read every entry between the project's current version and the new one before
writing any UI — a token's value, a component's markup, or a stated rule may have changed.

## Unreleased

- `tokens.css`: 4 more accent themes — `navy` (a third deliberately-tuned exception, the conventional
  darker/richer "enterprise" read, distinct from `slate`'s pale quiet and `indigo`'s vivid blue-purple
  despite a similar hue), `plum`, `gold`, `crimson` (mechanical, filling the remaining open gaps on the
  hue wheel). 12 themes total (11 named + the Ember default). DESIGN.md and the site demo updated to
  match.

## 1.0.0 — 2026-12-31

Initial release, extracted from the Body app's production design system.

- `tokens.css`: full colour system (warm neutrals + six-hue signal palette, both as `light-dark()`
  OKLCH pairs), two-face type scale (Figtree / Bricolage Grotesque, Vazirmatn / Estedad for Farsi),
  4px spacing scale, four-step radius scale ("pills press, tiles read"), warm-ink shadow scale, and a
  three-speed/three-easing motion scale.
- `style.css`: every component in `DESIGN.md`'s inventory (buttons, icon buttons, chips, tags, cards,
  the hero, stat tiles, inputs, the segmented control, dialogs/sheets, the toast, the tab bar, the
  FAB, the meter, the BMI-style scale), each built only from the tokens above.
- `vendor/`: self-hosted Figtree, Bricolage Grotesque, Vazirmatn, Estedad (OFL) and the full Phosphor
  icon set, both weights (MIT) — no CDN, no runtime font loading from a third party. The actual files
  aren't kept in this repo's git history; `scripts/build-fonts.mjs` pulls them from their own npm
  packages (Fontsource, Phosphor) at build time, so there's one canonical upstream source per font
  instead of a copy of the binary and its license text living here too. `vendor/icons.css` is
  generated from Phosphor's complete set rather than a hand-picked subset, so any icon it ships is
  available, not just the ones an earlier app happened to use. A published release already has
  everything baked in — installing this package needs no build step or network access of its own.
- `DESIGN.md`: the full write-up — identity, every scale's derivation, the component inventory, the
  "read at a glance" content rules, and the Farsi/RTL conventions.
- `AGENTS.md`: instructions for an agent working in a project that depends on this package — check
  for and pull updates before starting UI work, fix issues here first rather than patching around
  them locally.
- `DESIGN.md`'s `.tabs` entry now documents the placement/float attributes (`data-nav`, `data-float`)
  that were already in `style.css` but undocumented there.
- `tokens.css`: an 8-step tile radius ladder (`--r-1`…`--r-8`), with the existing `--r-s`/`--r-m`/
  `--r-l` names kept as aliases onto specific steps so no existing component needed to change, plus a
  single live `--radius-scale` multiplier (default `1`, today's values unchanged) switched via
  `html[data-radius="1".."8"]` — the same mechanism as `data-theme`/`data-nav` — so a project can dial
  every tile sharper or rounder together, instantly, without hand-picking new values per component.
  `--r-full` (pills) is deliberately never scaled — DESIGN.md's Radius section explains why, and now
  also gives concrete "how to use it" snippets (a fixed house style, or a saved person's preference
  the same way Appearance's `applyTheme()` works).
- `index.html`: a "Radius" section — swatches for all 8 ladder steps, and four real, independent
  `<iframe>` instances of the same sample card at different `data-radius` levels, showing every tile
  getting sharper/rounder together while the pill button in the same card stays a pill throughout.
- `index.html`: a "Menu placement" section (Top/Left/Right/Floating, each a real independent instance
  via an `<iframe>`, since the rule is keyed to `<html>` itself) and a "Right to left" side-by-side
  comparison (logical properties, the mirrored "forward" chevron, the Farsi typeface switch).
- `index.html` + a GitHub Pages deploy workflow (`.github/workflows/pages.yml`): the site itself is
  the living component reference, using the real fixed-position components (the nav bar, the FAB, a
  triggered dialog and toast) rather than flattened mockups — load it on a phone or a wide window and
  `.tabs` genuinely switches between a bottom bar and the left sidebar at 60rem, the same as any app
  built on this system. Light and dark are shown side by side, forced per panel, rather than as an
  in-page toggle (switching themes is a feature DESIGN.md's "Appearance" section gives to a consuming
  app, not something this site needs to reimplement). Sample content is domain-generic — this system
  isn't specific to a fitness app. There's no separate landing page and demo page. Pages can't run a
  build step on its own, so the workflow fetches the fonts/icons and copies only the served files
  into the deployed artifact.
- `tokens.css`: generalized the old Body-specific "diabetes mode" accent override into a general
  `html[data-accent="ocean"|"forest"|"teal"|"violet"|"indigo"|"rose"|"slate"]` theme mechanism
  (`ocean` keeps the original hand-tuned values and its medical-safety reasoning; `slate` is a second
  deliberately quiet theme, for a calm-rather-than-urgent house style; `forest`/`teal`/`violet`/
  `indigo`/`rose` are derived mechanically from Ember's own formula, hues spaced to stay clear of
  every signal colour and each other). `DESIGN.md`'s Colour system gets an "Accent themes" subsection
  with the hue table and a how-to-use snippet; `index.html` gets an "Accent themes" demo (8 real
  `<iframe>` instances, one per theme including the default).
