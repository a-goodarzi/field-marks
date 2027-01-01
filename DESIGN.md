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
   reads as one family, not five unrelated brand colours. Two hues — Ember and Volt — are allowed to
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
  — there is no manual toggle and none of this needs JavaScript.
- `style.css` — every reusable component, built only from the tokens above.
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

### Signal palette — one method, five voices

| Token | Light | Dark | Role |
|---|---|---|---|
| `--brand` | `oklch(51% 0.19 29)` | `oklch(74% 0.16 32)` | Ember — action, current value, the one record marker per screen |
| `--volt` | `oklch(48% 0.19 122)` | `oklch(84% 0.18 122)` | Volt — reserved for celebration: streaks, PRs, positive deltas |
| `--blue` | `oklch(48% 0.14 240)` | `oklch(76% 0.12 240)` | Azure — weight & body data |
| `--green` | `oklch(46% 0.12 155)` | `oklch(72% 0.13 155)` | Moss — medicine, done/success |
| `--amber` | `oklch(50% 0.15 75)` | `oklch(78% 0.13 75)` | Gold — food, calories, caution |
| `--violet` | `oklch(51% 0.13 300)` | `oklch(76% 0.12 300)` | Iris — age, history, admin |

Derivation: Ember and Volt (the two "loud" colours) sit at chroma 0.16–0.19. The four supporting
hues sit at chroma 0.12–0.14 — quieter on purpose, so colour alone tells you what *kind* of thing
you're looking at (blue chip = a weight row, amber chip = food, etc.) without the UI shouting five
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

**`--volt` is used in exactly four places, all genuinely "something good just happened," nowhere
else:** a habit's streak badge once it reaches 3 days in a row (Home, `habits.js`), the "Best so far"
badge shown live during a workout once today's set beats the previous best (`workout.js`), the
"New record" rows in the post-workout summary and the Progress → Trends "Personal records" list
(`workout.js`, `progress.js`), and the Progress → What-if weight-trend line when the predicted
change moves the same direction as the goal (`plan.js`). All five reuse the same `.tag.volt` /
`.chip.volt` tone mechanism (`.volt { --tone: var(--volt); }`) — no new markup pattern, no new
colour. Nowhere else in the app claims a record, a streak or a trend it hasn't actually computed
from logged data.

The What-if "on track" badge follows one explicit rule, since "good news" depends on direction: a
goal of kind `lose` wants a negative predicted weekly change, `gain` or `muscle` want positive, and
`fit` has no weight direction at all, so it never gets the badge. A change under 0.05 kg/week counts
as noise, not a direction, and also gets no badge. This is the only place in the app where a goal's
direction is used to colour a number; it exists because the What-if panel already predicts a weekly
change from data the person entered, and leaving a goal-aligned prediction in plain text was the one
inconsistency the Home/Workouts/Medicine pass left behind.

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
reason not to. Hues are spaced around the wheel deliberately (10/29/50/150/185/220–235/250/258/265/
290/300/325/350), never within ~15–25° of each other or of a signal hue, so no two themes — or a
theme and a signal colour — read as the same colour; where two themes do sit close in hue (`slate`/
`navy`/`indigo` all in the 250–265 range), they're differentiated by chroma and lightness instead,
the same way `ocean` already differs from `--blue` by being quieter rather than by a very different
hue.

**Only the accent moves.** A theme never touches a signal colour's meaning (weight stays Azure,
medicine stays Moss, and so on) — it would undermine "colour alone tells you what kind of thing
you're looking at" if the one hue meaning "action" could land on the same hue already meaning
something else for a given project's palette. Picking a new accent is a brand choice, not a
re-reading of what every colour on screen means.

### Documented exceptions (the only colours not drawn from a token)

- Pure white (`#fff`) as text/icon/stroke colour sitting on a gradient or a saturated signal fill
  (hero, avatar, primary button, FAB icon, the tour spotlight ring) — white is not itself a brand
  colour, it's the one legible choice on top of one.
- `.moves img`'s white background — the exercise-diagram artwork is drawn on white paper; themeing it
  would misrepresent the image.
- `.body-map .skin` / `.muscle` — anatomical skin/muscle tones. These describe a body, not the UI
  chrome, and are deliberately left outside the brand palette.
- `.pill`'s `rgb(0 0 0 / 0.2)` scrim and `#tour-spot`'s full-screen `rgb(0 0 0 / 0.62)` dimmer — both
  are translucent **darkening overlays**, not surfaces, so they stay pure black/alpha rather than a
  themed colour that would itself need a light/dark variant.

## Type system

Two faces, one scale.

- **Figtree** (`--font`) — every sentence, label, button and form field. A friendly geometric sans.
  Weights used: 500 (body), 600 (fields), 700 (labels), 800 (buttons, `h3`).
- **Bricolage Grotesque**, weight 800 (`--font-display`) — numbers and titles, and nothing else: `h1`,
  `h2`, the nav wordmark, the hero weight figure, `.stat strong`, `.kcal strong`, `.bmi-value` and the
  Play mode countdown. Narrow enough that a greeting with a name stays on one line. Paired with slightly
  negative letter-spacing (−0.01em to −0.03em).
- **Farsi:** Vazirmatn for sentences, Estedad for numbers and titles.

Scale: base **1rem (16px)**, ratio **1.25 (a major third)**, each step = `base × 1.25ⁿ` rounded to 3
decimals. No value on this list is hand-picked.

| Token | rem | px (16px root) | n | Typical use |
|---|---|---|---|---|
| `--fs-xs` | 0.64 | 10.24 | −2 | scale labels, fine print |
| `--fs-s` | 0.8 | 12.8 | −1 | muted text, form labels |
| `--fs-m` | 1 | 16 | 0 | body text (base), `h2` |
| `--fs-l` | 1.25 | 20 | 1 | sheet/dialog titles, `.stat strong` |
| `--fs-xl` | 1.563 | 25 | 2 | `h1` page titles, Play-mode move name |
| `--fs-xxl` | 1.953 | 31.25 | 3 | `.kcal strong` (calories/volume tallies) |
| `--fs-display` | 2.441 | 39.06 | 4 | `.bmi-value` |
| `--fs-hero` | 3.052 | 48.84 | 5 | the hero weight figure, Play-mode countdown |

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
| `--r-5` | 20px | `--r-m` | cards, the FAB |
| `--r-6` | 28px | | between a card and the hero |
| `--r-7` | 32px | `--r-l` | the hero, dialogs/bottom sheets, the empty state |
| `--r-8` | 44px | | a larger hero/decorative variant |
| `--r-full` | 1.5rem (24px) base → a full capsule at any normal pill height | | buttons, tags, the tab bar, the segmented control, meter tracks, the toast |

Avatars are always circles (`50%`), whatever the radius setting. A pill taller than 48px (the floating
menu, the voice bar) uses `calc(var(--r-full) * 2)`, so it stays a capsule and still follows the dial.

### Roundness as a live setting

Every step above is actually `calc(base × var(--radius-scale))` (`--r-1`'s base is 0, so it stays
square at any scale). `--radius-scale` defaults to `1` — today's values, unchanged — and a project can
override it live with `html[data-radius="1".."8"]`, the same mechanism `data-theme`/`data-nav` already
use: no JavaScript beyond setting the attribute, and every shape in the system — tiles and pills both
— gets sharper or rounder together, instantly. `"5"` is the normal amount (one step past dead centre);
`"1"` flattens every tile to a square and every pill to a plain rectangle; `"8"` nearly doubles
today's tile roundness (pills are already a full capsule by `"5"`, so they don't visibly change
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
| `--shadow-raised` | `0 4px 10px oklch(20% .02 45/12%), 0 20px 44px oklch(20% .02 45/16%)` | dialogs/sheets, the toast, the tour card |
| `--shadow-brand` | `0 10px 24px oklch(51% .19 29/38%)` | the hero, the FAB, the avatar's implicit glow via `--gradient-strong` |

## Motion

Three durations, three easings — matched to *why* something is moving, not just *what*.

| Token | Value | Meaning |
|---|---|---|
| `--dur-1` | 120ms | micro-feedback: hover, focus, an icon button's background |
| `--dur-2` | 220ms | standard: a sheet opening, a tab switching, a meter filling |
| `--dur-3` | 420ms | notable (reserved for next pass): a PR reveal, the tour spotlight's first move |
| `--ease-snap` | `cubic-bezier(.34,1.56,.64,1)` | a slight overshoot/"catch" — only for things the user just triggered on purpose: a button press, the FAB, a toast arriving, a sheet opening |
| `--ease-out` | `cubic-bezier(.16,1,.3,1)` | plain deceleration for passive/automatic motion: view fades, hover states, the tour spotlight sliding |
| `--ease-linear` | `linear` | continuous, measured motion: a meter's width filling |

`--ease-snap` is this system's signature motion and is deliberately rationed: it's used for `.btn`,
`.btn.primary`, `.icon-btn`, `.fab` (press feedback) and for dialogs/toasts (arrival), never for
passive transitions — overshoot everywhere would read as bouncy rather than confident.
`prefers-reduced-motion: reduce` disables every animation/transition app-wide (existing global rule,
unchanged).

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

Colour/category table (unchanged from the previous system, now generated from the palette above):

| Meaning | Icon | Tone |
|---|---|---|
| Weight | scales, chart-line-up | `--blue` (Azure) |
| Food, calories | fork-knife, fire | `--amber` (Gold) |
| Medicine | pill | `--green` (Moss) |
| Age, history | cake, calendar-blank | `--violet` (Iris) |
| Workouts, app | barbell | `--brand` (Ember) |
| Streaks, records | fire, flag | `--volt` (Volt) |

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

**`.chip`** — `--tap` square, `--r-s`, `color: var(--tone, var(--brand))`,
`background: color-mix(var(--tone) 14%, transparent)`. Tone modifiers: `.blue .green .amber .violet
.volt` (`.volt` only on a personal-record marker — see Colour system above).

**`.tag`** — pill, same `--tone` mechanism as `.chip`, used for the BMI label and similar single-word
status badges.

**`.card`** — `--surface`, `--r-m`, `--shadow`. **`.hero`** — `--r-l`, `--gradient-strong`,
`--shadow-brand`, white text; its `.value` sets the hero number in `--font-display` at `--fs-hero`.

**`.stat`** — tile inside a card; `strong` uses `--font-display` at `--fs-l`.

**`.avatar-lg`** — a `--fs-l`/`--font-display` scale-up of `.avatar` (still the gradient-fill circle,
still white text) for the one place an avatar is the subject of the view rather than a header
ornament: the identity strip at the top of Profile.

**`.section-label`** — a plain-text group heading between cards on a settings-style page (Profile):
Figtree 800, `--fs-s`, `--text-2`, uppercase, `0.06em` letter-spacing. Not a card, not a `<h2>` — it
sits directly in the `.view` grid and gets spacing for free from that grid's `gap`. Used to break a
long flat list of setting cards into "You", "Your day", "Sharing & privacy", "Your data", "About"
instead of one undifferentiated stack.

**Inputs (`input`, `select`, `textarea`)** — `--surface-2` fill, `--r-s`, 1px transparent border.
Focus: border becomes `--brand`, outline removed. Disabled: `opacity: .5`, `cursor: not-allowed`.
Error: `[aria-invalid="true"]` sets the border to `--danger` (ready for forms to flag a field; the
adjacent `.error` paragraph still carries the message, unchanged). `input.big` (weight/rep entry):
`--font-display` at `--fs-xl`.

**`label`** — `--text-2`, `--fs-s`, weight 700. **`form` / `.pair`** — unchanged grid layout.

**`.segmented`** — pill track (`--surface-2`), buttons transition background/colour/shadow over
`--dur-1`. Selected (`[aria-pressed=true]`): `--surface` background, `--shadow`.

**Every multi-group view is tabs.** Any view whose cards fall into more than one group becomes a
`.segmented` control plus one `.panel` per group (`hidden` on every panel but the first), instead of
one long scroll. Progress (Weight / Body / Trends / What-if) was the original case; every other view
with more than one group now follows it, with the same markup (`.segmented` with `data-panel`
buttons, sibling `.panel` elements with matching ids, wired once per page through the shared
`wireTabs(tabsId, prefix, panels)` helper in `app.js`) and the same visual language, no new
component:

| View | Tabs |
|---|---|
| Progress | Weight · Body · Trends · What if |
| Admin | People · Access · Coach · System |
| Home | Today · Trends |
| Food | Today · Plan & recipes |
| Workouts | Today · Tools & reference |
| Medicine | Today · History & list |
| Coach | Plan · Ask · Memory |

A banner that applies regardless of tab (Profile's identity strip and Admin link, Home's hero and
any nudge/shared-with-you card) sits above the `.segmented` control, outside every panel. A tour step
that points inside a non-default panel must switch to it first (see `tour.js`'s Food → "What can I
eat?" step, which clicks `[data-panel="plan"]` before finding its target) — a `.panel[hidden]` has no
layout, so pointing at something inside one without switching first collapses the spotlight.

**`dialog`** (bottom sheet / centred dialog ≥ 40rem) — `--surface`, `--r-l` (top corners only on
mobile), `--shadow-raised`. Entrance: `up` keyframe over `--dur-2` with `--ease-snap` (the "catch").
Backdrop: `oklch(14% .02 45 / 55%)` + blur.

**Two full-screen exceptions: `#tour` and `#onboard-sheet`** (the setup wizard) take over the whole
viewport instead of being a sheet over the page. Both share one hard rule: **never set `display:
flex` or `display: grid` on the `<dialog>` element itself** — only plain `position: fixed` children
(`#tour-spot`/`#tour-card`; the wizard's `.wizard-head`/`.wizard-body`/`.wizard-foot`) lay out inside
it. Setting a non-default `display` directly on a `<dialog>` broke its modal/top-layer rendering in
testing (the dialog stopped covering the viewport and other fixed page chrome showed through) — the
dialog's own `display` must stay at its default (`block`).

**`.spinner` / `.wizard-generating`** — a plain rotating ring (`border-top-color: var(--brand)`,
`spin` keyframe, `--ease-linear`), used once: the wizard's last step swaps its question for "Setting
things up…" and this spinner while the real save/build API calls run, with a 1.2 s floor so it is
never on screen too briefly to register. It is real work being shown, not a fake delay — the floor
only pads a fast answer, it never shortens a slow one.

**Appearance (light / dark / system).** The app otherwise never asks the person to repeat an OS
setting, but light/dark is the one exception people reasonably want to override per-app. A `.segmented`
of System / Light / Dark (asked once in the wizard, changeable later in Profile → Day → Appearance)
sets `data-theme` on `<html>`, which `tokens.css` reads to force `color-scheme` (System sets no
attribute, leaving the existing `color-scheme: light dark` to follow the OS as before). The choice is
saved to `localStorage` (read by a small inline script at the very top of `<head>`, before any
stylesheet, so a forced theme never flashes the OS one on load) and mirrored to `prefs.theme` on the
server so it follows the person to another device.

**`.toast`** — pill, `--text`/`--bg` inverted, `--shadow-raised` plus an inset top hairline in
`--volt` (every save is a small win). Entrance: `toast-in` keyframe, `--dur-2`/`--ease-snap`.

**`.left` (tile)** — `--surface-2`, `--r-s`, name in `--fs-xs` 800 muted, value in `--font-display` at `--fs-l`.
**`.facts`** — the tag row under a name: `--fs-xs` pills on `--surface-2`; `near` and `danger` levels in diabetes mode.

**`.fab`** — `--r-m` (square-ish, not a pill — the one circle-adjacent control that's deliberately a
tile, since it's the single most important target on the screen and a tile reads "press me" even
more than a pill at this size), `--gradient`, `--shadow-brand`. Active: `scale(0.9)` via `--ease-snap`.

**`.tabs`** — bottom bar (sidebar ≥ 60rem) by default; active icon gets `--brand-soft` background,
`--brand` colour, transition over `--dur-1`. The sidebar wordmark (`.logo`) sets the app's name in
`--font-display`.

A person can override the default placement, or ask for a floating look, from Profile → Menu
(see "Read at a glance" below); both are plain attributes on `<html>`, so nothing about `.tabs`
itself needs to change to support them:

- `html[data-nav="top"|"left"|"right"]` forces that placement regardless of viewport width — the
  icon-only sidebar styling (`left`/`right`) or the full-width top bar, instead of the default
  responsive switch. `.logo` is hidden in all three (there's no room for a wordmark at this size).
- `html[data-float]` turns `.tabs` into a see-through, icon-only capsule (`--r-full`, blurred
  translucent `--surface`) floating above the content near the bottom edge, labels still present for
  screen readers only (`font-size: 0`) — "classic bar or floating capsule" is the only choice offered
  as a "look," never combined with a side placement (`data-nav="left"|"right"`).
- Both attributes compose with `.fab`'s position so it never overlaps a non-bottom nav.

**`.meter`** — `--r-full` track (`--surface-2`), fill transitions `width` over `--dur-2` with
`--ease-linear` (continuous, measured — not a snap). `.over`: `--danger`. Tone modifiers follow the
same pattern as `.chip`/`.tag`: `.goal` (`--violet`, the calorie-goal ring) and `.brand` (`--brand`,
used for the setup wizard's step progress — a passive, measured fill, not a button, so it earns
`--ease-linear` rather than `--ease-snap`).

**`.scale`** (BMI bar) — four `--tone`-driven segments (blue/green/amber/brand), unchanged mechanism.

**flatpickr** (birth date) — recoloured entirely through the tokens above (`--surface`, `--text`,
`--brand`, `--surface-2`, `--text-2`); no flatpickr-specific colour values were introduced, so it
updates automatically if the palette ever changes.

## Rules

- Touch targets at least 44px (`--tap`). One main action per screen: the `+` button.
- Forms open in a sheet; delete always asks first; every save shows a toast.
- Text goes into the page with `textContent`, never `innerHTML`.
- No new colour value anywhere outside `tokens.css` except the documented exceptions above (white on
  a saturated fill, the anatomical body-map tones, and the two pure-black darkening overlays).
- `--volt` marks a real, already-computed win (a 3+ day streak, a beaten personal record) — see
  Colour system above for the exact four spots. Never used to invent a celebration the data doesn't
  support.

## Read at a glance

A page is read on a phone, mid-workout or mid-meal. **Show numbers and short labels, not sentences.** Food, Progress,
Pills and Workouts all follow this, and every new screen starts here.

| What you have | What to use | Helper |
|---|---|---|
| A number that matters (weight change, sleep, sets) | a **tile**: short name, big value, small unit, at most one tag or a few words | `tile(name, value, { unit, note, tag, tone, share })` in a `ul.left-grid` (`.three` for three across) |
| Facts about one thing (dose, macros, exercises, dates) | **tags** under its name, never a `·` chain | `factTags([[text, level]])` |
| A food, dish or suggestion | name, macro tags, large calories at the end | `macroTags(food)`, `kcalBlock(kcal)` |
| One value per row (records, history, weekly averages) | name and date on the left, the value on the right in `.record` | |
| Progress towards a target | the value, "x of y", and a `.meter`; a green "Enough" tag when reached | |
| Longer text somebody else wrote (warm-up, cool-down) | a row that opens a sheet | `foldRow()` |
| Text the coach wrote (it may use Markdown) | render it, never show the marks | `markdown(text)` in coach.js |
| Something that needs attention | one tag in `.amber` ("Too fast", "Low") next to the number | |

Rules:

- A label is one to four words. An explanation is at most one short muted line per card; drop it if the numbers say it.
- Keep a sentence only where it protects someone: medical limits, "not a full check", privacy.
- A tag is neutral by default. Colour only when it asks for something (amber), is a real win (volt), or is done (green).
- Delete lives inside the thing (its sheet or its history), not as a second icon squeezing the name in a list.
- A list with nothing in it shows nothing.
- The menu has two looks the person picks (Profile → Menu → Look): classic bar, or a floating capsule with icons only (`html[data-float]`, never for a side menu); In every menu the person's avatar is the Profile button, always there; the header has no second picture.
- Profile: large avatar at the top (opens the maker), then rows with an icon chip and the current setting, grouped You · Look and feel · Reminders · Privacy · My data (`PROFILE_ROWS` in app.js).
- A new page or feature gets a step in the tour (`TOUR` in tour.js), with its admin switch so it is skipped when off.
- Every card and tool also has a switch in `FEATURES` (shell.js), filed under its page, so an admin can turn off anything. Only Home, Profile and Admin themselves cannot be switched off.
- Signed numbers use `unicode-bidi: plaintext`, so the sign stays in front in Farsi (already set for tiles, tags and `.record`).

## Translation (Farsi) and RTL

- No call site anywhere needs to know about translation. `el(tag, text, attrs)` (app.js) runs every
  text argument, and `placeholder`/`aria-label`/`title`/`alt` attrs, through `t()` (i18n.js) before
  setting them — that covers everything built in JS, which is nearly everything in this app. A full
  document walk plus a `MutationObserver` (both in i18n.js) catch the rest: static markup written
  directly in index.html, and the handful of places that set `.textContent` or an attribute directly
  instead of through `el()`. Nothing needs editing when new UI text is added; `t()` just won't find a
  translation for it in `i18n/fa.json` until one is added there, and silently falls back to the
  English text in the meantime.
- `t(s)` is an exact-match lookup in `app/static/i18n/fa.json` (English string → Farsi), only applied
  when the resolved language is `fa`. Language is `localStorage.lang` ("system" follows
  `navigator.language`), mirrored to `prefs.lang` so it follows a person across devices, the same
  pattern `prefs.theme` already uses. Regenerate the extraction `i18n/messages.pot` lists strings
  still missing a translation (`tools/extract_strings.py`); it does not touch the app.
- `html[dir]` (set in an early inline `<script>` in `<head>`, before first paint, same as the theme
  script) does most of the RTL work for free: flex/grid main-axis order and every
  logical-property rule in `style.css` (`margin-inline-*`, `padding-inline-*`, `inset-inline-*`,
  `border-inline-*`, `text-align: start`) follow it automatically. Prefer a logical property to a
  physical `left`/`right` one in any new rule, the same way `.guide-link` already used
  `text-align: start` before this existed.
- A chevron (`.ph-caret-left`/`.ph-caret-right`, filled or not) still means "forward" when mirrored,
  so `html[dir="rtl"] .ph-caret-left, .ph-caret-right { transform: scaleX(-1); }` flips it — this is
  the one case a new icon can't skip thinking about RTL for.
- Numbers and dates read the same direction in every language, so the flatpickr calendar, the weight
  chart (`#chart`) and the BMI/5-a-day scale (`.scale`) are pinned `direction: ltr` regardless of
  page direction, rather than mirrored.
- Farsi gets its own typeface (`html[lang="fa"]` overrides `--font`/`--font-display` to Vazirmatn
  and Estedad, tokens.css) rather than reusing Figtree/Bricolage, which have no Farsi glyphs.
- A sentence built from pieces at runtime (`` `${count} of ${total} sets` ``) can't be looked up by
  `t()`, since the piece in the middle is different every time — use the `` tf`...` `` tagged
  template (i18n.js) instead; it turns the literal parts into a placeholder pattern (`"{} of {}
  sets"`), looks *that* up in `i18n/fa-patterns.json`, and drops the values back in. Any `t()`/`tf()`
  call that runs before the Farsi dictionaries finish loading (anything self-initializing at module
  load — a bare `fetch(...).then(...)` or an immediately-invoked render, not something `load()`
  calls later) must `await loadI18n()` first, or its *pattern*-built text is wrong forever: a plain
  `t()` miss self-heals later via the full-page walk, but a `tf()` miss has already baked the wrong
  words into an otherwise-correct-looking string (`"4 min · 6 moves"`) that no later walk can recover
  the pattern from.
- Every number shown in the app also needs to be in Farsi digits (۰۱۲۳۴۵۶۷۸۹) when the page is — this
  runs in the same place as the text substitution (`syncTextNode`/`syncAttr`, i18n.js), not as a
  separate pass, so it covers the same ground `t()`/`tf()` do automatically.
- A date formatted with `toLocaleDateString` needs `dateLocale()` (i18n.js), not a bare `"en-GB"`, or
  its month/weekday names stay English. `dateLocale()` returns `"fa-IR-u-ca-gregory"` for Farsi — the
  `-u-ca-gregory` part matters: plain `"fa-IR"` would switch to the Persian calendar, which would
  disagree with every date actually stored and shown elsewhere in the app.
- The coach's own replies (plan, check-in, ask, meal, food-estimate) are free text Claude writes
  fresh each time, so the dictionary can never cover them — the frontend sends the resolved language
  as `lang` (query param for the body-less endpoints, a `lang` field otherwise) on every coach
  request, and the backend (`app/coach.py`, `localize()`) appends a Farsi instruction to the system
  prompt when it is `"fa"`. Exercise *names* in a structured reply must stay exactly the English name
  from `EXERCISES`/`LIB` regardless of language — the frontend's own dictionary translates those for
  display, and the app matches sets/plans against that exact English text.

## More to see

No fold-out sections and no disclosure triangles. Something that is not always shown is a full-width row with a
caret on the right that opens a bottom sheet (`foldRow()` in common.js; a `<details>` in index.html is turned into one).

The same goes for pick lists: write a normal `<select>`; `pickList()` in common.js shows it as the value with a caret
and opens the choices in a sheet. No native drop-down arrows.

There are no empty-state boxes: a list with nothing in it shows nothing, and the + button is the way to add.
(`.empty` above is no longer used.)

## Saying instead of typing

Anything a person may want to say uses the one voice sheet (`openSay(date, ask)` in coach.js): record, listen, redo,
send, with the text box under it. Do not build a second recorder. Hands-free in a workout is the exception: it listens
on and off by itself (handsfree.js). The speech model of the chosen language is fetched ahead.

`icon()` and `ph` use the outline font, `chip()` and `phf` the filled one — any icon in Phosphor's set
works under either class without adding anything to `vendor/icons.css`.
