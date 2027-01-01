# For agents working in a project that depends on field-marks

This project's UI is built on the `field-marks` design system: `tokens.css` + `style.css` plus the
fonts/icons in `vendor/`, documented in full in `DESIGN.md`. Read `DESIGN.md` before writing or
restyling any UI in this project — it is the source of truth, not a summary to reinterpret.

## Before any UI work: check for an update

1. Find the installed version — `field-marks`'s entry in this project's `package.json`
   (`dependencies`/`devDependencies`), or the `version` field in `node_modules/field-marks/package.json`.
2. Compare it to the latest release: `npm view field-marks version`, or the latest tag at
   https://github.com/a-goodarzi/field-marks/releases.
3. If a newer version exists:
   - Update it first — `npm install field-marks@latest` (or, if this project vendors the files
     directly instead of using npm, re-copy `tokens.css`, `style.css`, `field-marks.js` and `vendor/` from the new
     release).
   - Read every entry in `CHANGELOG.md` between the old version and the new one before writing any
     new UI. A token's value, a component's markup, or a stated rule may have changed — code written
     against the old version silently drifts otherwise.
4. Only once the project is on the latest `field-marks` should new or restyled UI be written, and it
   must follow `DESIGN.md`'s component inventory exactly: no new raw colour, font-size, spacing,
   radius, shadow or easing value outside the named tokens. If a token doesn't cleanly cover what's
   needed, say so rather than inventing a one-off value.

## If you find a problem in the design system itself

A missing token, a component that doesn't cover a state this project needs, an inconsistency between
`DESIGN.md` and the actual CSS — fix it in the `field-marks` repo first (branch + pull request, never
push straight to `main` there), get it released as a new version, and *then* pull that update into
this project. Never patch around a design-system gap with a local one-off value or a project-specific
override — that is exactly the drift this package exists to prevent.

## Wiring this into a consuming project's own CLAUDE.md / AGENTS.md

A project that depends on `field-marks` should carry a short pointer in its own agent instructions,
for example:

> This project's UI follows the field-marks design system
> (`node_modules/field-marks/` or https://github.com/a-goodarzi/field-marks). Read its `AGENTS.md`
> before any UI work, including the version-check step.
