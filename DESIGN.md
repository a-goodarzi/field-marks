# Field Marks design system

This replaces ad hoc, one-off styling outright. Nothing here is a one-off pick: every colour,
size and motion value is a step on a stated scale, defined once in `tokens.css`, and every component
below is built only from those tokens. Build a brand-new component from this document alone and it
will automatically match.

## Identity

Built for apps read in short, decisive glances rather than browsed at length — a number checked
mid-task, a word drilled in passing, a stat glanced at and acted on — not a SaaS dashboard. The
system borrows its confidence from everyday things made purely to be read at a glance: stamped
numerals, instrument dials, a label printed once and never restyled. Two decisions make it unique
instead of defaulting to the generic "Inter + indigo-500 on white" look:

1. **Numbers and titles get a different, louder voice than sentences.** A tall, geometric display
   face (Bricolage Grotesque, set at a heavy weight) sets every big figure and every title. Body
   text is the plain, friendly Figtree. The contrast between the two is the
   whole point: every standout number reads like it's being called out, every sentence around it
   reads like someone talking to you.
2. **Colour is warm, not cold, and built from one formula.** Every neutral carries a faint warm (28°)
   tint instead of the cold blue-grey of a generic dashboard. Every accent hue is generated with the
   same method (`oklch(L C H)`, matched lightness bands between light and dark mode) so the palette
   reads as one family, not six unrelated brand colours. Two hues — Ember and Volt — are allowed to
   run hot (higher chroma) because they carry meaning: Ember is "do something", Volt is "something
   good just happened". Everything else stays quieter on purpose.

Shape follows one rule throughout: **pills press, tiles read.** Anything that behaves like a single
tap target — buttons, tags, the tab bar, the segmented control, meter tracks — is a full pill, the
"press here" shape. Anything you read as a surface — cards, chips, dialogs, the empty state — is a
confidently-rounded square tile, the "look here" shape. Two shapes, used consistently, instead of
rounding every corner the same amount.

## Files

- `tokens.css` — every colour, type step, spacing step, radius, shadow and motion value.
  Light and dark follow the device automatically via `color-scheme: light dark` and CSS `light-dark()`
  — no JavaScript needed. `html[data-theme="light"|"dark"]` forces one of them.
- `style.css` — every reusable component, built only from the tokens above.
- `field-marks.js` — optional. Opens dialogs and toasts and handles toggles and segmented controls, so
  plain HTML is enough. See Behaviour.
- `vendor/` — fonts and icons, self-hosted in the shipped package, no CDN, no internet needed at
  runtime: Figtree, Bricolage Grotesque, Vazirmatn and Estedad (all OFL), Phosphor icons (MIT). The
  files themselves aren't kept in this repo's git history — `scripts/build-fonts.mjs` pulls them from
  their own npm packages at build time (see README.md § Licenses); a published release already has
  them baked in, so a project installing this package needs no build step of its own.
  A consuming app adds its own third-party widgets (date pickers, etc.) and recolours them through
  these tokens rather than introducing new raw values.

## Colour system

Every colour is `oklch(L C H)` (or, for the near-neutral paper/ink tones, a hex chosen to match —
see below) inside `light-dark(light, dark)`. Light mode sits lower in lightness for contrast on
paper; dark mode sits higher for contrast on ink. That single rule governs every colour in the app.

### Neutrals — "paper & ink"

A warm hue (28°, the Ember family) at very low chroma runs through every neutral, so the UI never
reads as cold steel-and-glass. Given directly as sRGB hex (rather than oklch) so the browser's own
chrome — `<meta name=theme-color>`, the PWA manifest — can match the app pixel-for-pixel; the hex
values below *are* the warm-tinted oklch neutrals, just pre-converted.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `#f7f4f1` | `#15110d` | page background |
| `--surface` | `#fffdfb` | `#1f1914` | cards, dialogs, the tab bar |
| `--surface-2` | `#efe9e3` | `#2a211a` | recessed fields, meter tracks, inactive segments |
| `--text` | `#1c1712` | `#f7f1ea` | body text |
| `--text-2` | `#6b6058` | `#a89c8e` | muted text, meta, placeholders |
| `--line` | `#e6ded5` | `#352b22` | hairline borders between rows |

Contrast: `--text` on `--bg`/`--surface` exceeds 15:1 in both modes; `--text-2` on `--surface` is
≥ 4.6:1 in both modes — both clear WCAG AA for body text (4.5:1).

### Signal palette — one method, six voices

| Token | Light | Dark | Role |
|---|---|---|---|
| `--brand` | `oklch(51% 0.19 29)` | `oklch(74% 0.16 32)` | Ember — action, current value, the one record marker per screen |
| `--volt` | `oklch(48% 0.19 122)` | `oklch(84% 0.18 122)` | Volt — reserved for celebration: streaks, PRs, positive deltas |
| `--blue` | `oklch(48% 0.14 240)` | `oklch(76% 0.12 240)` | Azure — a data category, such as measurements |
| `--green` | `oklch(46% 0.12 155)` | `oklch(72% 0.13 155)` | Moss — done, success |
| `--amber` | `oklch(50% 0.15 75)` | `oklch(78% 0.13 75)` | Gold — caution, or a second data category |
| `--violet` | `oklch(51% 0.13 300)` | `oklch(76% 0.12 300)` | Iris — history, settings |

Derivation: Ember and Volt (the two "loud" colours) sit at chroma 0.16–0.19. The four supporting
hues sit at chroma 0.12–0.14 — quieter on purpose, so colour alone tells you what *kind* of thing
you're looking at (give each category in your app one hue and keep it) without the UI shouting five
things at once. Hue angles are spread around the wheel (29°, 75°, 122°, 155°, 240°, 300°) rather
than clustered, so each stays visually distinct even for colour-vision-deficient users (confirmed
against a deuteranopia/protanopia simulation: Ember/amber/moss/azure/iris remain separable by
lightness even when hue is compressed).

- `--brand-soft` / `--volt-soft`: the hue at `L ≈ 93–94%` light / `L ≈ 27–30%` dark, `C ≈ 0.04–0.09`
  — the tint used behind an icon chip or an active tab.
- `--brand-1` (`oklch(66% 0.19 40)`) / `--brand-2` (`oklch(53% 0.19 18)`): the two stops of
  `--gradient`, used only on the FAB.
- `--gradient-strong` (`oklch(58% 0.19 33) → oklch(44% 0.17 16)`): a deeper pair of the same hue
  family, used wherever white text or icons sit on top (hero, avatar, primary buttons) — this is the
  one place the palette is allowed a gradient, and it stays within the Ember hue family rather than
  reaching for an unrelated second colour.

**`--volt` means "something good just happened" and nothing else:** a streak, a personal best, a
change in the direction the person wants. Use it only for something your app has actually computed,
never to invent a celebration. It uses the same tone mechanism as every other colour
(`.volt { --tone: var(--volt); }`).

### Danger

| Token | Light | Dark | Role |
|---|---|---|---|
| `--danger` | `#b8252a` | `#ff6b70` | error text, invalid fields, over-limit meters and values |
| `--on-danger` | `#fff` | `#15110d` | text on a solid `--danger` fill |

No accent theme changes these, so an error stays red when the accent is green. Never use `--brand` for
an error.

```html
<label>Amount<input type="number" aria-invalid="true"></label>
<p class="error">Enter a number above zero.</p>
```

### Contrast

Small text is at least 4.5:1 and icons at least 3:1, in every accent, light and dark. This is why
light-mode lightness differs a little by hue: green and teal look brighter than red at the same
number, so they sit lower. Check a new accent against `--surface`, its own `--brand-soft`, and white
on its gradients.

### Accent themes

Ember (hue 29) is the default brand hue — the one colour used for action, the current/record marker,
and the FAB/hero gradient. A project can swap it for one of eleven alternates, live, with one
attribute:

```html
<html data-accent="ocean">
<!-- or "forest", "teal", "violet", "indigo", "rose", "slate", "navy", "plum", "gold", "crimson";
     no attribute = Ember -->
```

Same mechanism as `data-theme`/`data-nav`/`data-radius` — no JavaScript beyond setting it, and nothing
else in the palette moves: every signal colour (`--blue`, `--green`, `--amber`, `--violet`, `--volt`)
and every neutral stays exactly as `:root` defines it, only `--brand`/`--brand-1`/`--brand-2`/
`--brand-soft`/`--gradient`/`--gradient-strong`/`--shadow-brand` change.

| Theme | Hue | Note |
|---|---|---|
| (default) | 29 (Ember) | warm red-orange |
| `ocean` | ~220–235 | blue-teal, deliberately quieter (chroma 0.11–0.14, not 0.19) — designed as a medical-safety accent: blue reads as calm, and keeping it quieter than a full-strength accent means a true red danger/warning elsewhere on screen still reads as the loudest thing on the page |
| `forest` | 150 | green |
| `teal` | 185 | blue-green, between forest and ocean |
| `violet` | 290 | purple |
| `indigo` | 265 | blue-purple, between ocean and violet |
| `rose` | 350 | pink-red |
| `slate` | 250 | deliberately quiet (chroma 0.04–0.06, not 0.19) — not a safety constraint like `ocean`, just a project that wants "action" to read as quiet confidence rather than energy, e.g. a productivity tool where Ember's full chroma everywhere would feel too loud |
| `navy` | 258 | deliberately darker and richer, not quiet like `slate` or vivid like `indigo` (chroma ~0.11–0.13, lightness ~0.38–0.68 — notably lower than every other theme) — the conventional **enterprise** read: a navy suit, not a pastel or a vivid brand colour, conservative and trustworthy rather than energetic or calm |
| `plum` | 325 | magenta-purple, between rose and violet |
| `gold` | 50 | warm amber-gold, between Ember and the `--amber` signal hue |
| `crimson` | 10 | deep red, between `rose` and Ember |

`forest`/`teal`/`violet`/`indigo`/`rose`/`plum`/`gold`/`crimson` follow Ember's own derivation exactly
— `--brand-1` is hue+11, `--brand-2` is hue−11, `--gradient-strong`'s stops are hue+4/hue−13, same
chroma — with lightness lowered where a hue needs it for the contrast targets above. `ocean`, `slate` and `navy` are the three deliberate departures, each for
the stated reason above — pick a new theme's chroma mechanically unless it has an equally concrete
reason not to. Hues are spread around
the wheel, but not evenly. A few sit close to a signal hue (Forest is 5° from Moss, Violet 10° from
Iris) or to each other (`slate`, `navy` and `indigo` at 250–265, told apart by chroma and lightness).
Check an accent against the signal colours your screens show next to it.

**Only the accent moves.** A theme never touches a signal colour's meaning (weight stays Azure,
medicine stays Moss, and so on) — it would undermine "colour alone tells you what kind of thing
you're looking at" if the one hue meaning "action" could land on the same hue already meaning
something else for a given project's palette. Picking a new accent is a brand choice, not a
re-reading of what every colour on screen means.

### Documented exceptions (the only colours not drawn from a token)

- Pure white (`#fff`) as text, icon or stroke colour on a gradient or a saturated fill (hero, avatar,
  primary button, FAB icon) — white is not itself a brand colour, it's the one legible choice there.
- `.pill`'s `rgb(0 0 0 / 0.2)` scrim — a translucent darkening overlay, not a surface, so it stays
  pure black with alpha.

## Type system

Two faces, one scale.

- **Figtree** (`--font`) — every sentence, label, button and form field. A friendly geometric sans.
  Weights used: 500 (body), 600 (fields), 700 (labels), 800 (buttons, `h3`).
- **Bricolage Grotesque**, weight 800 (`--font-display`) — numbers and titles, and nothing else: `h1`,
  `h2`, the nav wordmark, the hero figure, `.stat strong` and `.tally strong`. Narrow enough that a
  greeting with a name stays on one line. Paired with slightly negative letter-spacing (−0.01em to
  −0.03em).
- **Farsi:** Vazirmatn for sentences, Estedad for numbers and titles.

Scale: base **1rem (16px)**, ratio **1.25 (a major third)**, each step = `base × 1.25ⁿ` rounded to 3
decimals. No value on this list is hand-picked.

| Token | rem | px (16px root) | n | Typical use |
|---|---|---|---|---|
| `--fs-xs` | 0.64 | 10.24 | −2 | scale labels, fine print |
| `--fs-s` | 0.8 | 12.8 | −1 | muted text, form labels |
| `--fs-m` | 1 | 16 | 0 | body text (base), `h2` |
| `--fs-l` | 1.25 | 20 | 1 | sheet/dialog titles, `.stat strong` |
| `--fs-xl` | 1.563 | 25 | 2 | `h1` page titles |
| `--fs-xxl` | 1.953 | 31.25 | 3 | `.tally strong` |
| `--fs-display` | 2.441 | 39.06 | 4 | one standout reading |
| `--fs-hero` | 3.052 | 48.84 | 5 | the hero figure, a countdown |

Line-height: 1.5 for running body text (`body`); 1.15–1.2 for display headings; 1.05 for hero/display
numerals (tight on purpose — a big stamped number doesn't need line-height breathing room).

## Spacing

Base unit **4px** (`0.25rem`). `s1`–`s4` step by one unit at a time for fine control between related
elements; from `s5` the step doubles to two units so large gutters don't multiply into clutter.

| Token | rem | px | Step |
|---|---|---|---|
| `--s1` | 0.25 | 4 | 1× |
| `--s2` | 0.5 | 8 | 2× |
| `--s3` | 0.75 | 12 | 3× |
| `--s4` | 1 | 16 | 4× |
| `--s5` | 1.5 | 24 | 6× |
| `--s6` | 2 | 32 | 8× |

## Radius — "pills press, tiles read"

Two shape languages, one dial: a pill (`--r-full`) always means "press here" and a tile means "look
here" — that distinction is in each shape's own base amount, not in whether a single roundness
setting reaches it. Both follow `--radius-scale` (below), so one control genuinely dials the *whole*
system sharper or rounder, pills included, rather than leaving pills as a fixed exception.

### The tile ladder

`--r-1` through `--r-8` is the full scale a tile's corner radius is drawn from — a stated ladder, not
hand-picked per component, the same discipline the type and spacing scales already follow. The three
names every component in this document already uses (`--r-s`, `--r-m`, `--r-l`) are kept as aliases
onto specific steps, so nothing elsewhere changes; reach for a raw `--r-N` directly only when a new
component needs a size the three names don't cover.

| Token | Value | Alias | Used by |
|---|---|---|---|
| `--r-1` | 0 | | square — an exceptional, deliberate choice, never a default |
| `--r-2` | 4px | | barely rounded |
| `--r-3` | 8px | | subtle |
| `--r-4` | 14px | `--r-s` | icon chips/tiles, inputs/textareas, thumbnails, the advice banner |
| `--r-5` | 20px | `--r-m` | cards, the hero, the FAB |
| `--r-6` | 28px | | between a card and the hero |
| `--r-7` | 32px | `--r-l` (capped at 36px) | dialogs and bottom sheets |
| `--r-8` | fully round | | a circle on a square, a capsule on a rectangle |
| `--r-full` | 1.5rem (24px) base → a full capsule at any normal pill height | | buttons, tags, the tab bar, the segmented control, meter tracks, the toast |

Avatars are always circles (`50%`), whatever the radius setting. A pill taller than 48px (the floating
menu, the voice bar) uses `calc(var(--r-full) * 2)`, so it stays a capsule and still follows the dial.

A track that holds pills (the segmented control, the floating menu) takes its pill's radius plus the
padding between them, capped so it is still square at level 1:
`min(var(--r-full) + var(--s1), var(--r-full) * 2)`. The two curves then stay parallel at every level.

### Roundness as a live setting

Every step above is actually `calc(base × var(--radius-scale))` (`--r-1`'s base is 0, so it stays
square at any scale). `--radius-scale` defaults to `1` — today's values, unchanged — and a project can
override it live with `html[data-radius="1".."8"]`, the same mechanism `data-theme`/`data-nav` already
use: no JavaScript beyond setting the attribute, and every shape in the system — tiles and pills both
— gets sharper or rounder together, instantly. `"5"` is the normal amount (one step past dead centre);
`"1"` flattens every tile to a square and every pill to a plain rectangle; `"6"` to `"8"` are gentle
steps (1.1, 1.2, 1.3), so rectangles stay rectangles, and `--r-l` is capped at 36px so
dialogs never become capsules (pills are already a full capsule by `"5"`, so they don't visibly change
further — border-radius clamps to 50% of a box's own size no matter how large the value requests).
This is a tool for a project to pick a house style (or offer as a person's own preference, the same
way Appearance does for light/dark) — not something this document's own components switch between
themselves.

**How to use it:**

- **Pick a fixed house style once**, at the document level, same as choosing a brand colour — nothing
  to wire up:
  ```html
  <html data-radius="7">
  ```
- **Offer it as a person's own setting**, the same pattern Appearance's `applyTheme()` already uses
  (save the choice, apply it before first paint so it never flashes the default):
  ```js
  function applyRadius(level) {           // level: "1".."8"
    document.documentElement.dataset.radius = level;
    localStorage.setItem("radius", level);
  }
  // next load, before first paint (e.g. the same inline <script> in <head> that restores theme):
  var r = localStorage.getItem("radius");
  if (r) document.documentElement.dataset.radius = r;
  ```
- **Leave it unset** to keep today's exact values (`--radius-scale: 1`) — no attribute, no behaviour
  change, nothing to migrate for a project that doesn't want this.

## Elevation

Shadow colour is drawn from the warm ink hue (`oklch(20% 0.02 45 / α)`), never neutral black, so
elevation reads as "lifted off warm paper" rather than a generic grey drop-shadow.

| Token | Value | Used by |
|---|---|---|
| `--shadow` | `0 1px 2px oklch(20% .02 45/8%), 0 8px 24px oklch(20% .02 45/8%)` | resting cards, segmented's selected pill |
| `--shadow-raised` | `0 4px 10px oklch(20% .02 45/12%), 0 20px 44px oklch(20% .02 45/16%)` | dialogs/sheets, the toast |
| `--shadow-brand` | `0 10px 24px oklch(51% .19 29/38%)` | the hero, the FAB, the avatar's implicit glow via `--gradient-strong` |

## Motion

Three durations, three easings — matched to *why* something is moving, not just *what*.

| Token | Value | Meaning |
|---|---|---|
| `--dur-1` | 120ms | micro-feedback: hover, focus, an icon button's background |
| `--dur-2` | 220ms | standard: a sheet opening, a tab switching, a meter filling |
| `--dur-3` | 420ms | notable: something worth noticing, such as a new record |
| `--ease-snap` | `cubic-bezier(.34,1.56,.64,1)` | a slight overshoot/"catch" — only for things the user just triggered on purpose: a button press, the FAB, a toast arriving, a sheet opening |
| `--ease-out` | `cubic-bezier(.16,1,.3,1)` | plain deceleration for passive/automatic motion: view fades, hover states |
| `--ease-linear` | `linear` | continuous, measured motion: a meter's width filling |

`--ease-snap` is this system's signature motion and is deliberately rationed: it's used for `.btn`,
`.btn.primary`, `.icon-btn`, `.fab` (press feedback) and for dialogs/toasts (arrival), never for
passive transitions — overshoot everywhere would read as bouncy rather than confident.
`prefers-reduced-motion: reduce` disables every animation/transition app-wide (existing global rule,
unchanged).

### Animation classes

Add one class to an element. No JavaScript is needed to play it on load.

| Class | Motion | Use it for |
|---|---|---|
| `.anim-fade` | fades in | content that has just loaded |
| `.anim-rise` | comes up 0.5rem | cards and list items |
| `.anim-drop` | comes down 1rem | banners and notices at the top |
| `.anim-slide` | comes in from the start edge, mirrored in RTL | side content, next step |
| `.anim-slide-end` | comes in from the end edge, mirrored in RTL | previous step, end-side panel |
| `.anim-zoom` | settles from a larger size | a photo or a big number |
| `.anim-flip` | tips into place | a revealed answer |
| `.anim-blur` | comes into focus | images and headlines |
| `.anim-pop` | grows with a small overshoot | something the person just added |
| `.anim-shake` | shakes once | a rejected value or action |
| `.anim-swing` | swings once from the top | a notification bell |
| `.anim-wiggle` | tilts side to side once | "look here" on a small icon |
| `.anim-pulse` | grows and shrinks, repeating | something waiting for attention |
| `.anim-bounce` | hops, repeating | a hint to press or scroll |
| `.anim-float` | drifts up and down, repeating | an illustration on an empty screen |
| `.anim-beat` | beats twice, repeating | favorites and health |
| `.anim-blink` | fades in and out, repeating | recording or live state |
| `.anim-spin` | turns, repeating | a loading icon |
| `.anim-shimmer` | a light sweeps across, repeating | a placeholder while loading |

```html
<div class="card anim-rise">Saved</div>
```

A `dialog` slides up on its own. Give it one of these classes to open it differently; it plays on every
`showModal()`:

```html
<dialog class="anim-pop">...</dialog>
```

#### Timing

| Control | Classes | Variable |
|---|---|---|
| speed | `.anim-fast` (half), `.anim-slow` (double) | `--anim-duration` |
| delay | `.anim-delay-1` 150ms, `-2` 300ms, `-3` 600ms | `--anim-delay` |
| repeat | `.anim-once`, `.anim-loop` | `--anim-repeat` |
| easing | `.anim-snap`, `.anim-smooth`, `.anim-linear` | `--anim-ease` |

```html
<div class="card anim-rise anim-slow anim-delay-2">Saved</div>
<div class="card anim-rise" style="--anim-duration: 900ms">Saved</div>
```

Put `.anim-stagger` on a list to start its animated children one after another, `--anim-step` apart
(80ms by default, the delay stops growing at the eighth item):

```html
<div class="stack anim-stagger">
  <div class="card anim-rise">First</div>
  <div class="card anim-rise">Second</div>
</div>
```

The variables are inherited, so a value set on a container also times the animations inside it.

To play one again, remove the class, read `element.offsetWidth`, then add it back.
`prefers-reduced-motion: reduce` switches all of them off, so never let motion be the only signal.

## Iconography

Phosphor, outline `<i class="ph ph-name">` / filled `<i class="phf ph-name">` (active tab, icon
chips). `vendor/icons.css` is generated at build time from the full Phosphor set (see `scripts/
build-fonts.mjs`) — every icon the font ships is available under this naming, nothing to add by hand.

Icon sizing is its own small scale (glyphs aren't text, so they don't sit on the type scale):

| Context | Size |
|---|---|
| `.icon-btn` glyph | 1.25rem |
| `.chip` glyph | 1.35rem |
| `.tabs i` glyph | 1.4rem |
| `.fab` glyph | 1.6rem |

Give each meaning in your app one icon and one tone, and keep them together everywhere, for example
measurements in `--blue`, done in `--green`, caution in `--amber`, history in `--violet`, streaks and
records in `--volt`.

## Component inventory

Every state below is implemented in `style.css` exactly as written — nothing here is aspirational.

**`.btn`** — pill, `--r-full`, min-height `--tap` (44px), `background: var(--surface-2)`.
Hover: background mixes 15% of `--text` into `--surface-2`. Active: `scale(0.96)` via `--ease-snap`.
Disabled: `opacity: .5` (existing rule), transform/filter cleared. Focus: global `:focus-visible` ring
(`--brand`, 2px, 2px offset).
**`.btn.primary`** — `background: var(--gradient-strong)`, white text. Hover: `brightness(1.08)`.
Active: `brightness(0.94)` + the inherited `scale(0.96)`.
**`.btn.toggle[aria-pressed=true]`** — `--brand-soft` background, `--brand` text (unchanged mechanism).

**`.icon-btn`** — circular, `--tap` square, transparent. Hover: `--surface-2` background, `--text`
colour. Active: `scale(0.88)`. Disabled: `opacity: .3`, default cursor (existing rule).
`.icon-btn.ticked`: `--green` (medicine taken).

**`data-tip`** — a tooltip on a button or link, CSS only: `--text`/`--bg` inverted, shown on hover and
keyboard focus after a short pause. Above by default, `data-tip-at="bottom"` for below;
`data-tip-align="start"` or `"end"` near a screen edge. Keep it to a few words. Touch screens have no
hover, and screen readers don't rely on it, so an icon button still needs its `aria-label`.

```html
<button type="button" class="icon-btn" aria-label="Delete" data-tip="Delete">
  <i class="ph ph-trash"></i>
</button>
```

**`.chip`** — `--tap` square, `--r-s`, `color: var(--tone, var(--brand))`,
`background: color-mix(var(--tone) 14%, transparent)`. Tone modifiers: `.blue .green .amber .violet
.volt` (`.volt` only on a personal-record marker — see Colour system above).

**`.tag`** — pill, same `--tone` mechanism as `.chip`, for single-word status badges.

**`.card`** — `--surface`, `--r-m`, `--shadow`. **`.hero`** — `--r-m`, `--gradient-strong`,
`--shadow-brand`, white text; its `.value` sets the hero number in `--font-display` at `--fs-hero`.

**`.stat`** — tile inside a card; `strong` uses `--font-display` at `--fs-l`.

**`.avatar`** — a `--tap` circle with white initials on `--gradient-strong`. **`.thumb`** — a `--tap`
picture, `--r-s`, cropped to fill.

**`.avatar-group`** — avatars that overlap, each ringed in the colour behind it, with `.avatar.more`
counting the rest. Say who they are in the group's `aria-label`.

```html
<div class="avatar-group" role="group" aria-label="AK, JM and 4 more">
  <span class="avatar">AK</span><span class="avatar">JM</span><span class="avatar more">+4</span>
</div>
```

**`.avatar-lg`** — a larger `.avatar` (still a gradient-filled circle with white text) for the one
place an avatar is the subject of the view.

**`.section-label`** — a plain-text group heading between cards: Figtree 800, `--fs-s`, `--text-2`,
uppercase, `0.06em` letter-spacing. It sits directly in the `.view` grid and gets its spacing from the
grid's `gap`.

**Inputs (`input`, `select`, `textarea`)** — `--surface-2` fill, `--r-s`, 1px transparent border.
Focus: border becomes `--brand`, outline removed. Disabled: `opacity: .5`, `cursor: not-allowed`.
Error: `[aria-invalid="true"]` sets the border to `--danger` (ready for forms to flag a field; the
adjacent `.error` paragraph still carries the message, unchanged). `input.big` (one number that matters):
`--font-display` at `--fs-xl`.

**Checkbox, radio, switch** — the native inputs, redrawn; no class needed. 1.25rem, 2px `--text-2` border.
Checked: `--brand` fill (checkbox) or dot (radio), the mark in `--bg`. A checkbox has `--r-2` corners and
a radio is always a circle, whatever the radius setting, so the two are never confused.
`role="switch"` on a checkbox makes it a switch: a `--r-full` track that follows the radius setting.
Wrap one in `label.check` to put its text beside it; the row is a 44px target. With the text in a `span`
before the input, the control sits at the far end:

```html
<label class="check"><input type="checkbox">Remember me</label>
<label class="check"><input type="radio" name="plan">Monthly</label>
<label class="check"><span>Notifications</span><input type="checkbox" role="switch"></label>
```

**Slider (`input[type=range]`)** — `--r-full` track and thumb, `--brand` before the thumb. Firefox colours
that part itself. Elsewhere `field-marks.js` sets `--fill` as the person drags; after setting a value or
adding a slider from code, call `fieldMarks.fill(slider)`. Without the script there is no coloured part.

```html
<label>Volume<input type="range" min="0" max="100" value="40"></label>
```

**File (`input[type=file]`)** — a normal field whose button is a pill in `--brand-soft`.

```html
<label>Photo<input type="file" accept="image/*"></label>
```

**Date and time** — native `type="date"`, `"time"` and `"datetime-local"` inputs, styled as fields. The
calendar or clock that opens belongs to the browser; don't rebuild it.

```html
<label>Day<input type="date"></label>
<label>Start<input type="time"></label>
```

**`.search`** — a pill field with a magnifier. Keep a `placeholder`: the clear button (`data-clear`) shows
only when something is typed. `field-marks.js` empties the field, fires `input` and `change`, and keeps
the focus there.

```html
<div class="search">
  <i class="ph ph-magnifying-glass"></i>
  <input type="search" placeholder="Search" aria-label="Search">
  <button type="button" class="icon-btn" data-clear aria-label="Clear"><i class="ph ph-x"></i></button>
</div>
```

**`.combo`** — autocomplete: an `input[role="combobox"]` and a `ul.options[role="listbox"]` it names with
`aria-controls`. `field-marks.js` shows the options containing what was typed, moves through them with the
arrow keys, picks with `Enter` or a press, closes on `Escape`, and fires `input` and `change`. The typed
text stays allowed. It filters the options already in the list; to load them from a server, replace the
list's items as the person types.

```html
<label for="fruit">Fruit</label>
<div class="combo">
  <input id="fruit" type="text" role="combobox" aria-controls="fruit-list" aria-expanded="false" aria-autocomplete="list" autocomplete="off">
  <ul class="options" id="fruit-list" role="listbox" hidden>
    <li role="option">Apple</li>
    <li role="option">Banana</li>
  </ul>
</div>
```

**`.stepper`** — a number with minus and plus on one track. `data-step` on a button raises or lowers the
number by that many `step`s, within `min` and `max`, and fires `input` and `change`. The button at a limit
gets `aria-disabled`. Use it for small counts; for anything larger let the person type.

```html
<div class="stepper">
  <button type="button" data-step="-1" aria-label="Less"><i class="ph ph-minus"></i></button>
  <input type="number" value="1" min="0" max="10" inputmode="numeric" aria-label="Servings">
  <button type="button" data-step="1" aria-label="More"><i class="ph ph-plus"></i></button>
</div>
```

**`label`** — `--text-2`, `--fs-s`, weight 700. **`form` / `.pair`** — unchanged grid layout.

**`.pagination`** — a `nav` of links or buttons, each at least 44px and `--r-full`. The current page
(`aria-current="page"`) is `--brand` on `--brand-soft`. For an unavailable arrow use `aria-disabled="true"`
on a link with no `href`, or `disabled` on a button.

```html
<nav class="pagination" aria-label="Pages">
  <a aria-disabled="true" aria-label="Previous"><i class="ph ph-caret-left"></i></a>
  <a href="?page=1" aria-current="page">1</a>
  <a href="?page=2">2</a>
  <a href="?page=2" aria-label="Next"><i class="ph ph-caret-right"></i></a>
</nav>
```

**`.segmented`** — pill track (`--surface-2`), buttons transition background/colour/shadow over
`--dur-1`. Selected (`[aria-pressed=true]`): `--brand-soft` background, `--brand` text, `--shadow`.

**Every multi-group view is tabs.** A view whose cards fall into more than one group gets a
`.segmented` control and one `.panel` per group (`hidden` on every panel but the first), instead of one
long scroll. Anything that applies to every group sits above the control, outside the panels.

**`.menu`** — a dropdown: a native `popover` holding plain buttons and links, `--surface`, 44px rows.
`.danger` for a destructive item, `hr` between groups. The browser opens it from `popovertarget`, and
closes it on `Esc` or a click outside. `field-marks.js` puts it under its button (above when there is no
room) and closes it when an item is picked; without the script it opens centred. It animates like a
dialog: add an `.anim-*` class. It is a list of buttons reached with Tab, so don't add `role="menu"`.

```html
<button type="button" class="btn" popovertarget="actions">Actions</button>
<div class="menu" id="actions" popover>
  <button type="button">Save</button>
  <button type="button" class="danger">Delete</button>
</div>
```

**`dialog`** (bottom sheet / centred dialog ≥ 40rem) — `--surface`, `--r-l` (top corners only on
mobile), `--shadow-raised`. Entrance: `up` keyframe over `--dur-2` with `--ease-snap` (the "catch").
Backdrop: `oklch(14% .02 45 / 55%)` + blur.

**`.skeleton`** — the shape of something still loading, with the `.anim-shimmer` sweep: a text line by
default, `.short` for a last line, `.block` for a card or picture, `.circle` for an avatar. Mark skeletons
`aria-hidden="true"` and put `aria-busy="true"` on the container being filled.

```html
<div class="stack" aria-hidden="true">
  <span class="skeleton"></span>
  <span class="skeleton short"></span>
</div>
```

**`dialog.drawer`** — a dialog from the side: full height, `--r-l` on its inner corners, for filters or a
secondary menu. It comes from the end side, `.start` from the other, and both mirror in RTL. It opens,
closes and animates like any dialog.

```html
<button type="button" class="btn" data-open="filters">Filters</button>
<dialog class="drawer" id="filters" aria-label="Filters">
  <button type="button" class="icon-btn" data-close aria-label="Close"><i class="ph ph-x"></i></button>
</dialog>
```

**`.spinner`** — a plain rotating ring (`border-top-color: var(--brand)`, `--ease-linear`). Show it
only while real work is running.

**Appearance (light / dark / system).** Follow the device by default and let the person override it: a
`.segmented` of System / Light / Dark that sets `data-theme` on `<html>` (System sets no attribute).
Save the choice and apply it with a small inline script at the top of `<head>`, before any stylesheet,
so a forced theme never flashes the other one on load.

**`.toast`** — pill, `--text`/`--bg` inverted, `--shadow-raised` plus an inset top hairline in
`--volt` (every save is a small win). Entrance: `toast-in` keyframe, `--dur-2`/`--ease-snap`.

**`.empty`** — an icon, a short heading, one muted line and one button, centred. Only for a screen with
nothing else on it; an empty list inside a screen still shows nothing.

```html
<div class="empty">
  <i class="ph ph-bookmark"></i>
  <h2>No saved places</h2>
  <p class="muted">Places you save appear here.</p>
  <button type="button" class="btn primary">Add a place</button>
</div>
```

**`.banner`** — a message that stays on the page: `--r-s`, its tone at 14% behind `--text`, the icon in the
tone. `--blue` for information by default, `.success` (`--green`), `.warning` (`--amber`), `.danger`
(`--danger`). Use `role="status"`, or `role="alert"` for `.danger`. A toast confirms something that just
happened and leaves by itself; a banner stays until it no longer applies. A close button is optional:

```html
<div class="banner warning" role="status">
  <i class="ph ph-warning"></i>
  <div><strong>Storage is almost full</strong>Delete a few photos.</div>
  <button type="button" class="icon-btn" data-close aria-label="Close"><i class="ph ph-x"></i></button>
</div>
```

**`.row`** — a list line: a leading chip, `.grow` (a `strong` name over a `.muted` line), then a caret or a
value. Use an `a` when the whole row opens something. Rows that follow each other get a `--line` between
them; `.card.row` is a single row as its own card.

```html
<a class="row" href="/saved">
  <span class="chip"><i class="ph ph-star"></i></span>
  <span class="grow"><strong>Saved items</strong><span class="muted">12 total</span></span>
  <i class="ph ph-caret-right"></i>
</a>
```

**`.fold`** — more to see: a `button.row` with a caret, and the `dialog` it opens, in one `div.fold`.
Folds that follow each other share a card and get a line between them.

```html
<div class="card">
  <div class="fold">
    <button type="button" class="row" data-open="notes"><strong class="grow">Notes</strong><i class="ph ph-caret-right"></i></button>
    <dialog id="notes" aria-label="Notes">…</dialog>
  </div>
</div>
```

**`.accordion`** — a native `details` with a `summary` and a caret: opens in place, no script. Items that
share a `name` close each other. Use it for reading, such as questions and answers; for a form or anything
long, use `.fold`.

```html
<details class="accordion" name="help">
  <summary>Is it free?<i class="ph ph-caret-down"></i></summary>
  <p>Yes.</p>
</details>
```

**`.stat-row`** — a whole line as a button: a name over a `.muted` line, the value at the end. In a list,
rows get a `--line` between them. **`.record`** — that value, in `--font-display`.

**`.steps`** — a numbered `ol` for instructions. **`.advice`** — a short note on an `--amber` tint; empty,
it shows nothing. **`.pill`** — a small capsule on a darkened scrim, for a `.hero`. **`.scale-labels`** —
four words under a `.scale`, in the same column widths. **`.wide`** — a full-width button under a card's
content.

**`.appbar`** — the top of a screen: a `div` with an `h1` and an optional `p`, then one control or avatar.

**`.carousel`** — a row that scrolls sideways and stops on each item, 80% wide so the next one shows
(`.full` for one at a time). Swiping needs no script. Give it `tabindex="0"`, `role="region"` and a label.
`data-prev` and `data-next` on a button move it by one item. It never moves by itself.

```html
<div class="carousel" id="photos" tabindex="0" role="region" aria-label="Places">
  <div class="card">Lake</div>
  <div class="card">Forest</div>
</div>
<button type="button" class="icon-btn" data-next="photos" aria-label="Next"><i class="ph ph-caret-right"></i></button>
```

**`.tile`** — `--surface-2`, `--r-s`, name in `--fs-xs` 800 muted, value in `--font-display` at `--fs-l`.
Put tiles in a `.tiles` list, two across, or three with `.three`. `.warning` means close to a limit,
`.danger` past it:

```html
<ul class="tiles three">
  <li class="tile"><span class="name">Used</span><span class="amount"><strong>12</strong><small>GB</small></span></li>
  <li class="tile warning"><span class="name">Left</span><span class="amount"><strong>3</strong><small>GB</small></span></li>
</ul>
```

**`.facts`** — the tag row under a name: `--fs-xs` pills on `--surface-2`; `.warning` and `.danger` levels.

**`.fab`** — `--r-m` (square-ish, not a pill — the one circle-adjacent control that's deliberately a
tile, since it's the single most important target on the screen and a tile reads "press me" even
more than a pill at this size), `--gradient`, `--shadow-brand`. Active: `scale(0.9)` via `--ease-snap`.

**`.breadcrumbs`** — a `nav` around an `ol`: links in `--text-2`, the current page (`aria-current="page"`)
in `--text`, a chevron between that mirrors in RTL. Links are 44px tall and the list wraps.

```html
<nav class="breadcrumbs" aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li aria-current="page">Photos</li>
  </ol>
</nav>
```

**`.tabs`** — bottom bar (sidebar ≥ 60rem) by default; active icon gets `--brand-soft` background,
`--brand` colour, transition over `--dur-1`. The sidebar wordmark (`.logo`) sets the app's name in
`--font-display`.

A person can override the default placement, or ask for a floating look; both are plain attributes on `<html>`, so nothing about `.tabs`
itself needs to change to support them:

- `html[data-nav="top"|"left"|"right"]` forces that placement regardless of viewport width — the
  icon-only sidebar styling (`left`/`right`) or the full-width top bar, instead of the default
  responsive switch. `.logo` is hidden in all three (there's no room for a wordmark at this size).
- `html[data-float]` turns `.tabs` into a see-through, icon-only capsule (`--r-full`, blurred
  translucent `--surface`) floating above the content near the bottom edge, labels still present for
  screen readers only (`font-size: 0`) — "classic bar or floating capsule" is the only choice offered
  as a "look," never combined with a side placement (`data-nav="left"|"right"`).
- Both attributes compose with `.fab`'s position so it never overlaps a non-bottom nav.

In the menu, `.wide-only` marks a link that only the sidebar shows, and `.avatar.avatar-tab` puts the
person's avatar where an icon would be.

**`.meter`** — `--r-full` track (`--surface-2`), fill transitions `width` over `--dur-2` with
`--ease-linear` (continuous, measured — not a snap). `.danger` on the fill: `--danger`. Tones: `.goal` (`--violet`)
and `.brand` (`--brand`, for step progress).

**`progress`** — the native element, no class: `--r-full`, `--brand` on `--surface-2`. Without a `value`
a highlight keeps moving. Use it for a task that is running; use `.meter` for how much of a target is
reached.

```html
<label>Uploading<progress value="60" max="100">60%</progress></label>
<label>Connecting<progress></progress></label>
```

**`.scale`** — a bar of four `--tone`-driven segments with a marker.

**`.tally`** — an icon chip beside one big number at `--fs-xxl`.

**`.select` / `.select-value`** — a native `<select>` shown as its value with a caret; your own script
opens the choices in a sheet:

```html
<span class="select">
  <button type="button" class="select-value"><span>Weekly</span><i class="ph ph-caret-down"></i></button>
  <select aria-hidden="true" tabindex="-1"><option>Weekly</option><option>Monthly</option></select>
</span>
```

**`.table`** — a wrapper around a `table`: `--surface-2`, `--r-s`, `--line` between rows, headers in
`--fs-xs` muted. The wrapper scrolls sideways, not the page; give it `tabindex="0"`, `role="region"` and a
label so a keyboard can scroll it. `.num` on a `th` or `td` aligns it to the end.

```html
<div class="table" tabindex="0" role="region" aria-label="Storage">
  <table>
    <thead><tr><th>Folder</th><th class="num">Size</th></tr></thead>
    <tbody><tr><td>Photos</td><td class="num">12 GB</td></tr></tbody>
  </table>
</div>
```

**`.md`** — spacing and type for running prose, such as rendered Markdown.

### Renamed classes

The old names still work and will be removed in 3.0.

| Old | Use |
|---|---|
| `.left-grid`, `.left` | `.tiles`, `.tile` |
| `.near` | `.warning` |
| `.over` | `.danger` |
| `.picker`, `.pick` | `.select`, `.select-value` |
| `.off`, `.bare` | the `hidden` attribute |

## Behaviour

`field-marks.js` is optional. Load it once:

```html
<script src="node_modules/field-marks/field-marks.js" defer></script>
```

| HTML | What it does |
|---|---|
| `data-open="id"` on a button | opens the `dialog` with that id, or shows the `.toast` or `.banner` with that id |
| `data-close` on a button | closes the dialog, toast or banner around it |
| `data-duration="4000"` on a `.toast` | how long it stays, 2000 ms by default |
| `.btn.toggle` | flips `aria-pressed` |
| `.segmented`, or `data-choose` on any group | keeps one button pressed |
| `popovertarget` and `.menu[popover]` | places the menu by its button and closes it on a pick |
| `data-clear` on a button | empties the field in the same `.search` |
| `data-step="1"` or `"-1"` on a button | raises or lowers the number in the same `.stepper` |
| `input[type=range]` | colours the part before the thumb (`--fill`) |

```html
<button type="button" class="btn primary" data-open="entry">Add</button>
<dialog id="entry" aria-label="Add an entry">
  <button type="button" class="btn" data-close>Cancel</button>
</dialog>
```

From your own code, `fieldMarks.open("saved")` and `fieldMarks.close("saved")` do the same. Toggles and
groups fire `change` after the press:

```js
document.querySelector(".segmented").addEventListener("change", function (event) {
  console.log(event.target.textContent);
});
```

If a framework such as React owns the pressed state, call `event.preventDefault()` in that button's
click handler and the script leaves it alone.

## Rules

- Touch targets at least 44px (`--tap`). One main action per screen.
- Forms open in a sheet; delete always asks first; every save shows a toast.
- Text goes into the page with `textContent`, never `innerHTML`.
- No new colour value anywhere outside `tokens.css` except the documented exceptions above.
- `--volt` marks a real, already-computed win, never an invented one.

**Text never touches the edge of its shape.** Anything with a background or a border keeps space before
and after its text: at least `--s2` (8px), and `--s3` (12px) or more for a filled shape. Keep the padding
a class gives you, and do not strip it with a `p-0` style reset. For an action that should look like text,
use `.btn.plain`: no fill, `--s2` on each side, the same 44px target. A label too long for one line wraps
inside the padding.

## Read at a glance

A page is read on a phone, in the middle of doing something else. **Show numbers and short labels, not
sentences.**

| What you have | What to use |
|---|---|
| A number that matters | a tile (`.tile` in a `ul.tiles`, `.three` for three across): short name, big value, small unit, at most one tag |
| Facts about one thing | tags under its name (`.facts`), never a `·` chain |
| One value per row | name and date on the left, the value on the right in `.record` |
| Progress towards a target | the value, "x of y", and a `.meter` |
| Longer text | a row that opens a sheet |
| Something that needs attention | one `.amber` tag next to the number |

- A label is one to four words. An explanation is at most one short muted line per card.
- Keep a sentence only where it protects someone: safety limits, privacy.
- A tag is neutral by default. Colour only when it asks for something (amber), is a real win (volt), or
  is done (green).
- Delete lives inside the thing it deletes, not as a second icon beside its name in a list.
- A list with nothing in it shows nothing. A whole screen with nothing on it may use `.empty`.
- No disclosure triangles. Something not always shown is a full-width row with a caret that opens a
  sheet (`.fold`). An `.accordion` is for reading only.

## Translation and RTL

- `html[dir="rtl"]`, set before first paint, does most of the work: flex and grid order and every
  logical property in `style.css` follow it. Prefer a logical property to `left`/`right` in new rules.
- A caret still means "forward" when mirrored, so `style.css` flips `ph-caret-left` and
  `ph-caret-right`. A new directional icon needs the same thought.
- `.scale` stays `direction: ltr`, like a clock face.
- `html[lang="fa"]` switches to Vazirmatn and Estedad (`tokens.css`).
- Signed numbers use `unicode-bidi: plaintext`, so the sign stays in front (already set for tiles,
  tags and `.record`).
