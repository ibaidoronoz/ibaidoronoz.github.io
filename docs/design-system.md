# Design system

The site has one visual idea: **a control room for software that runs**. Dense where the
data is, calm where the reading is. Every effect has to earn its place; a portfolio with
twelve animations reads as a portfolio with none.

## Constraints that are not negotiable

- **Static only.** No backend, no analytics, no cookies, no third-party fonts or CDNs.
- **Works without JavaScript.** Content, navigation and every project stay reachable with
  JS disabled. `details`, anchors and CSS do the work.
- **`prefers-reduced-motion: reduce` disables all motion**, not just the big one.
- **Zero cost.** GitHub Free + Pages. No paid service, no external image host.
- **Everything in `dist/` is public.** Treat a build artifact as a press release.

## Tokens

Defined once in `src/styles/global.css` under `:root`. Never hardcode a colour, radius or
font stack in a component.

| Token | Meaning |
|---|---|
| `--bg`, `--bg-2` | Page and raised surface |
| `--card`, `--card-strong` | Glass surfaces |
| `--ink`, `--ink-2`, `--muted` | Text hierarchy |
| `--rule` | Hairlines and borders |
| `--cyan`, `--violet`, `--pink` | Brand ramp, used in `--grad`; retuned in light mode |
| `--accent` | Per-project hex from `projects.yaml` |
| `--glow`, `--wash` | How much colour a shadow (`--glow`) or a decorative wash (`--wash`) may carry |
| `--shadow-card`, `--shadow-panel`, `--step-bg` | Elevation and step surfaces; `none`/tuned in dark |
| `--dg-*` | Diagram palette for inline SVG, per theme |

The site started dark-only; it ships two themes with the same identity, and dark is the
default.

## Theme

Dark is the CSS default and what a first visit gets. The toggle writes `data-theme="light"`
or `"dark"` on `<html>` plus `data-theme-mode="light" | "dark" | "auto"`; `auto` is resolved
against `prefers-color-scheme` in `Base.astro` before paint.

- Tokens are declared twice: `:root` (dark) and `[data-theme='light']`. There is no
  `prefers-color-scheme` block in the stylesheet, and adding one brings back the drift this
  replaced.
- Without JavaScript the page is dark: only the pre-paint script can read the choice.
- Light is not an inversion of dark. It builds with surfaces (white cards on a cool grey
  page) where dark glows. `--glow` (100% dark, 40% light) scales every coloured shadow and
  `--wash` (1 / 0) turns the decorative accent washes off; the aurora is off in light
  (`--aurora-1..3`). A new coloured shadow that ignores `--glow` will read as a stain on
  white.
- Diagram tokens (`--dg-ink`, `--dg-card`, `--dg-panel`, `--dg-chip`, `--dg-tile`,
  `--dg-line`, `--dg-line-strong`, `--dg-muted`, `--dg-muted-soft`, `--dg-ok`, `--dg-warn`,
  `--dg-accent`) exist for inline SVG. A hardcoded hex inside a diagram survives in exactly
  one theme and disappears in the other.
- Text keeps a 4.5:1 contrast on its own surface in both themes. Light retunes the brand
  ramp for that reason (`--cyan` becomes a real blue, so the three-stop `--grad` does not
  collapse into a single hue); do not reuse the dark values in light.
- Social cards (`src/lib/og.ts`) are rendered dark on purpose: an image does not follow the
  theme of the page.
- `@media print` forces a light palette and hides the chrome, so `/cv` prints to a clean A4
  PDF.

## Type

System fonts only. Identity comes from scale, weight and spacing, not from a downloaded
face:

- Display: `clamp()` steps, weight 750, tracking `-0.03em`.
- Body: 1.0625rem / 1.65.
- Labels and data: mono, uppercase, `0.16em` tracking.

Rules: one h1 per page, no more than three type sizes per section, never centre a paragraph
longer than two lines.

## Motion budget

At most **three signature moments** on the home page:

1. The career timeline: the line draws once, the stops follow.
2. The method pipeline: one step opens at a time.
3. Reveal on scroll, once per section.

Anything else is decoration and should be deleted before adding a fourth. Duration is
200–800 ms; nothing loops forever except an explicit status pulse, and that pulse must be
subtle enough to ignore.

Forbidden: parallax libraries, scroll hijacking, GSAP/Framer Motion, animated gradients on
text, more than the two stack marquee rows.

## Layout

- `--wrap: 72rem`, fluid gutters, no horizontal scroll at 320 px.
- Featured work uses a bento grid: two large cards, four medium, and a closing wide card when
  the count is odd. Do not give every card the same weight; hierarchy is the point.
- Case studies: prose max 46rem, with a sticky rail for sections on wide screens.
- Breakpoints at 44rem and 52rem only.

## Visuals

- Every project has a diagram, defined in `projects.yaml` as `diagram: { kind, nodes }`:
  `flow`, `fork`, `layers` or `loop`. `FlowDiagram.astro` renders it with the project accent.
- The four complex ones (Kizuna, Engineering Platform, Oracle, Nakama) are hand-made inline SVG
  in `src/components/diagrams/` and are referenced by name.
- No screenshots. A local app with demo data reads as a half-finished capture, and the light
  UI of most tools breaks the dark surface.
- Below 52rem the SVG hides and the same nodes render as a vertical list, so the text stays
  legible on a phone.

## Accessibility floor

- Visible focus on every interactive element.
- Colour is never the only carrier of meaning; status has a label.
- `details`/`summary` for expandable content: no custom accordions.
- Axe clean and Lighthouse accessibility ≥ 95 before a PR to `main`.
- The filter buttons keep every project visible when JS is off.

## Performance floor

- No client-side framework, no hydration.
- Total JS shipped under 10 KB, uncompressed.
- No source maps in `dist/`.
- Lighthouse performance ≥ 95 on a throttled mobile run before a PR to `main`.


## Theme and design implementation

- Dark is the CSS default (`:root`) and what a first visit gets; light is `[data-theme='light']`.
  The toggle writes `data-theme` plus `data-theme-mode` and stores the choice (`auto` removes it).
- `auto` is resolved against `prefers-color-scheme` in `Base.astro` before paint. Do not add a
  `prefers-color-scheme` block to `global.css`: that is the drift it was removed for. No JS means
  dark.
- Every colour comes from a token; a hardcoded hex or `rgba()` dark value is what made light look
  dirty (near-black step buttons, a violet fog over the hero).
- Light builds with surfaces, not light: white cards on `--bg`, `--shadow-card` for the lift, and
  `--glow` (100% dark, 40% light) on every coloured shadow. `--wash` (1 / 0) turns the decorative
  accent washes off and the aurora is off in light. Keep it that way when adding a glow.
- Inline SVGs paint with `--dg-*` tokens (`--dg-ink`, `--dg-card`, `--dg-line`, ...). Never
  hardcode a hex in a diagram or it will disappear in one of the two themes.
- Social cards in `og/*.png.ts` are rendered dark on purpose: an image does not follow the
  theme of the page.

- Two themes. Colour comes from `--grad` and each project's `accent` (hex in `projects.yaml`);
  light and dark only differ in tokens, never in layout or copy.
- Motion is pure CSS/vanilla JS. At most three signature moments on the home page; see
  `docs/design-system.md` for the budget and the forbidden list.
- Everything must stay disabled under `prefers-reduced-motion` and the page must work
  without JS.
- Visuals may illustrate ideas but never invent data (no fake metrics, logs or users).
- `components` renders twice: the name/role strip on the featured card (`index.astro`) and
  the cards in the hand-made diagram of that project. `includes` is bookkeeping only.
- A case study's frontmatter `flow` is ignored when the project has a `diagram`: the diagram
  already shows the architecture.
- Every project has a diagram, never a screenshot: `flow`, `fork`, `layers` or `loop`, defined
  in `projects.yaml`. The four complex ones stay hand-made in `src/components/diagrams/`.
