# Changelog

All notable changes to this design system are listed here. An agent updating a project's copy of
`field-marks` should read every entry between the project's current version and the new one before
writing any UI — a token's value, a component's markup, or a stated rule may have changed.

## 1.0.0 — 2026-12-31

Initial release, extracted from the Body app's production design system.

- `tokens.css`: full colour system (warm neutrals + six-hue signal palette, both as `light-dark()`
  OKLCH pairs), two-face type scale (Figtree / Bricolage Grotesque, Vazirmatn / Estedad for Farsi),
  4px spacing scale, four-step radius scale ("pills press, tiles read"), warm-ink shadow scale, and a
  three-speed/three-easing motion scale.
- `style.css`: every component in `DESIGN.md`'s inventory (buttons, icon buttons, chips, tags, cards,
  the hero, stat tiles, inputs, the segmented control, dialogs/sheets, the toast, the tab bar, the
  FAB, the meter, the BMI-style scale), each built only from the tokens above.
- `vendor/`: self-hosted Figtree, Bricolage Grotesque, Vazirmatn, Estedad (OFL) and Phosphor 2.1.2
  icons (MIT) — no CDN, no runtime font loading from a third party. The actual files aren't kept in
  this repo's git history; `scripts/build-fonts.mjs` pulls them from their own npm packages
  (Fontsource, Phosphor) at build time, so there's one canonical upstream source per font instead of
  a copy of the binary and its license text living here too. A published release already has them
  baked in — installing this package needs no build step of its own.
- `DESIGN.md`: the full write-up — identity, every scale's derivation, the component inventory, the
  "read at a glance" content rules, and the Farsi/RTL conventions.
- `AGENTS.md`: instructions for an agent working in a project that depends on this package — check
  for and pull updates before starting UI work, fix issues here first rather than patching around
  them locally.
- `demo/index.html` + a GitHub Pages deploy workflow (`.github/workflows/pages.yml`): a built,
  deployed live reference of every component, plus a landing page (`index.html`) — Pages can't run a
  build step on its own, so the workflow fetches the fonts and copies only the served files into the
  deployed artifact.
