# KRX LAB — Tactical Instrument UI Implementation Contract

**Version:** 1.0.0  
**Effective:** 2026-12-26  
**Owner:** Kraionix / KRX LAB  
**Audience:** AI design and implementation agents building any KRX LAB interface.  
**Status:** Normative. This file supersedes earlier style notes, selection records and demo captures. If this file conflicts with any other style artifact, this file wins.

**Visual companion:** [`cards/instrument.html`](cards/instrument.html) — dark and light theme specimen. The card is a visual quick reference, not a responsive layout template. Fonts are self-hosted beside it in `cards/fonts/`. Mark source SVG is embedded in §5 so the contract is self-contained.

---

## 1. Scope and non-negotiables

This is the single visual contract for **every KRX LAB interface**: operational apps, dashboards, desktop clients, admin consoles, public sites, documentation and marketing pages. Implement the visual grammar by default. Layout, navigation and content may differ by product; the grammar below may not.

The organisation is a one-principal, AI-native lab: Kraionix is the human authority and final verification gate; autonomous agents execute inside guardrails. Where an interface orchestrates agents or shows agent work, it must make **human-in-the-loop (HITL) decisions first-class** and expose **evidence**. Purely editorial or marketing surfaces inherit the visual grammar but must not fabricate operational state. The visual language is a calm laboratory instrument, not a showroom.

### Mandatory rules

1. **12 px is the absolute floor** for every visible character: metadata, timestamps, badges, table headers, nav indexes, chart labels, captions, legal text and disabled labels included. Never shrink type to make a layout fit; shorten copy, wrap, reflow or scroll instead. Body copy defaults to 14–16 px, not 12 px.
2. Use **only the eight base hex values** in §3 plus alpha variants derived from them. Do not introduce red, green, blue, yellow, purple, tertiary greys or a library palette.
3. **No gradients, shadows, blur, glass, glow, noise, bevels or 3D.** Surfaces are flat; hierarchy comes from ink, hairlines, space and type.
4. **Human intent in Inter; machine output in JetBrains Mono.** Do not set prose in mono or logs in sans.
5. **Orange is scarce.** One solid orange primary action per view. An open human gate owns that action. Never use white text on orange; use `#09090B`.
6. **State is carried by glyph + label, not colour alone.** The four canonical states are `QUEUED`, `RUNNING`, `VERIFIED` and `BLOCKED`.
7. **Dark is the default for operational surfaces; light ('manual') is a first-class mode for reading surfaces.** Every product ships both themes with identical information hierarchy.
8. **The mark geometry is fixed.** Do not redraw, rotate, outline, animate or recolour its core by state.
9. **No fake telemetry.** Every number, status, marker and timeline maps to real data. Demo data must be labelled as demo data.
10. **Icons are simple 1.5 px line icons.** No emoji, no clip-art, no multicolour icon packs, no decorative illustrations.

---

## 2. Style identity

**Name:** Tactical Instrument.  
**Lineage:** industrial/technical utilitarian UI, instrument-panel and control-room interfaces, rational typographic grids.  
**Character:** dense, quiet, evidence-led, unsentimental, precise.  
**Not:** cyberpunk, HUD cosplay, glassmorphism, SaaS bento, neumorphism, Material clone, neon terminal, corporate marketing gradient.

Design thesis: a dark-first control surface where machine output and human intent are typographically distinct, orange marks live work and required attention, and every ornament has to justify itself as data or state. The negative space of the mark expresses the same rule: four agent rays around one human core.

Voice: service-manual and flight-recorder tone. State the run, agent, stage, elapsed time, evidence and next action. No anthropomorphic 'thinking' copy, no roleplay between agents, no marketing superlatives in product UI.

---

## 3. Colour system

### 3.1 Base palette (fixed, eight values)

| Token | Hex | Role |
| --- | --- | --- |
| `canvas` | `#09090B` | Dark outer field; always the inset/evidence background |
| `surface` | `#121215` | Dark panels; light surface is an alpha of ink over paper |
| `border` | `#27272A` | Hairlines, structure, mark-tile border |
| `text.primary` | `#F4F4F5` | Primary ink on dark; paper in light |
| `text.secondary` | `#A1A1AA` | Secondary ink on dark; dark-alpha ink on light |
| `text.muted` | `#71717A` | Decorative/non-essential ink only; never the sole carrier of required information |
| `accent` | `#FF4500` | Signal Orange: fill, rule, marker, large display accent; one primary action per view |
| `accent.text` | `#FF6B35` | Small-text legibility grade on dark only; resolves to `text.primary` on light |

Every other colour in a codebase must resolve to one of these, an alpha variant, or a transparent state. Do not add tints with new hex values; use `rgba()` based on the palette. Do not use pure `#000000` or `#FFFFFF`.

### 3.2 Semantic theme map

| Semantic token | Dark | Light |
| --- | --- | --- |
| `bg` | `#09090B` | `#F4F4F5` |
| `surface` | `#121215` | `rgba(9, 9, 11, 0.035)` |
| `inset` | `#09090B` | `#09090B` |
| `inset.ink` | `#F4F4F5` | `#F4F4F5` |
| `inset.ink-2` | `#A1A1AA` | `#A1A1AA` |
| `line` | `#27272A` | `rgba(9, 9, 11, 0.16)` |
| `line.strong` | `rgba(244, 244, 245, 0.22)` | `#27272A` |
| `ink` | `#F4F4F5` | `#09090B` |
| `ink-2` | `#A1A1AA` | `rgba(9, 9, 11, 0.68)` |
| `ink-3` | `#71717A` | `rgba(9, 9, 11, 0.54)` |
| `accent` | `#FF4500` | `#FF4500` |
| `accent.text` | `#FF6B35` | `#09090B` (use ink; no small orange text on paper) |
| `on-accent` | `#09090B` | `#09090B` |
| `accent.tint` | `rgba(255, 69, 0, 0.09)` | `rgba(255, 69, 0, 0.08)` |
| `hover` | `rgba(244, 244, 245, 0.06)` | `rgba(9, 9, 11, 0.06)` |
| `active` | `rgba(244, 244, 245, 0.10)` | `rgba(9, 9, 11, 0.10)` |
| `scrim` | `rgba(9, 9, 11, 0.74)` | `rgba(9, 9, 11, 0.56)` |

**Light-theme inset rule:** dark inset blocks (`#09090B` with `#F4F4F5` ink) are reserved for machine evidence such as logs, code, raw output and terminal panes. They are not a second dark theme inside light pages. Everything else uses the light map.

### 3.3 Orange hierarchy (MUST follow)

1. **Identity:** the orange core of the mark. This is the one permanent, non-semantic exception; it is never an action.
2. **Gate action:** when a human gate is open, its confirmation is the only solid orange action on the view. A `START RUN` / `CREATE` / `NEW` control becomes secondary or ghost while the gate is awaiting a decision.
3. **Attention container:** a 3 px accent rail, a 6–7 px square marker, a gate-row tint, and the `HUMAN DECISION REQUIRED` label on dark. These are signals, not extra buttons.
4. **Live state:** small half-filled diamonds, live metric numerals, tiny status squares, active-agent tile borders. These stay small.
5. **Everything else:** ink, paper, hairlines. Active navigation uses ink, not orange. Decorative orange rules or boxes in production are prohibited.

If a view needs two primary-orange actions, resolve the hierarchy instead of adding a colour. Orange marks live work, required attention or the one action that moves the system forward.

### 3.4 Contrast and accessibility rules

| Pair | Contrast | Rule |
| --- | ---: | --- |
| `#FF4500` on `#09090B` | 5.78:1 | Fine for text and UI; still avoid long orange paragraphs |
| `#FF4500` on `#121215` | 5.43:1 | Fine for text and UI |
| `#FF4500` on `#F4F4F5` | 3.13:1 | Large text, fills, rules, markers only; **never small text** |
| `#09090B` on `#FF4500` | 5.78:1 | The only label colour on orange controls |
| `#F4F4F5` on `#FF4500` | 3.13:1 | Forbidden |
| `#FF6B35` on `#09090B` | 7.02:1 | Small accent text on dark only |
| `#FF6B35` on `#F4F4F5` | 2.58:1 | Forbidden |

Mandatory: 4.5:1 for normal text, 3:1 for large text (≥24 px regular or ≥18.66 px bold) and UI component boundaries. `ink-3` is decorative; use `ink-2` for required metadata. Never convey status by colour alone. Every chart has a text or table equivalent. Target WCAG 2.2 AA.

### 3.5 Token reference

```css
:root {
  --font-sans: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  --radius-control: 4px;
  --radius-panel: 6px;
  --control-height: 36px;
  --touch-target: 44px;
}
html[data-theme='dark'] {
  --bg: #09090B; --surface: #121215; --inset: #09090B;
  --line: #27272A; --line-strong: rgba(244, 244, 245, 0.22);
  --ink: #F4F4F5; --ink-2: #A1A1AA; --ink-3: #71717A;
  --accent: #FF4500; --accent-text: #FF6B35; --on-accent: #09090B;
  --accent-tint: rgba(255, 69, 0, 0.09);
  --hover: rgba(244, 244, 245, 0.06); --active: rgba(244, 244, 245, 0.10);
  --scrim: rgba(9, 9, 11, 0.74);
}
html[data-theme='light'] {
  --bg: #F4F4F5; --surface: rgba(9, 9, 11, 0.035); --inset: #09090B;
  --line: rgba(9, 9, 11, 0.16); --line-strong: #27272A;
  --ink: #09090B; --ink-2: rgba(9, 9, 11, 0.68); --ink-3: rgba(9, 9, 11, 0.54);
  --accent: #FF4500; --accent-text: #09090B; --on-accent: #09090B;
  --accent-tint: rgba(255, 69, 0, 0.08);
  --hover: rgba(9, 9, 11, 0.06); --active: rgba(9, 9, 11, 0.10);
  --scrim: rgba(9, 9, 11, 0.56);
}
```

---

## 4. Typography

### 4.1 Families and roles

- **Inter** (weights 400, 500, 600, 650, 700, 800) — headings, labels, controls, prose, human voice. 650 may render as 700 when static weights only exist.
- **JetBrains Mono** (weights 400, 500, 600, 700) — run IDs, agent IDs, paths, commands, logs, timestamps, numeric data, uppercase machine labels, code. Use `font-variant-numeric: tabular-nums` wherever numbers align.
- Self-host WOFF2 files with `font-display: swap`; do not call third-party font hosts in production. If the licensed files are unavailable, use the fallback stacks in §3.5 and keep the size/weight rules unchanged. The bundled files in `cards/fonts/` are Latin subsets; for other scripts, add the complete family files while keeping the same families and weights.
- The machine voice is a material, not a costume. Do not set paragraphs longer than two lines in mono; do not set logs in Inter.

### 4.2 Type ramp

| Token | Size / line-height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- |
| `display-xl` | 88 / 0.93 | 800 | -0.058em | Hero display on large screens only |
| `display-l` | 64 / 0.95 | 800 | -0.050em | Landing hero, large editorial opener |
| `display-m` | 48 / 0.98 | 800 | -0.045em | Page hero on tablet/small desktop |
| `title-xl` | 32 / 1.05 | 700 | -0.030em | Page title |
| `title-l` | 24 / 1.10 | 700 | -0.025em | Section title |
| `title-m` | 20 / 1.15 | 650 | -0.020em | Panel/group title |
| `title-s` | 18 / 1.20 | 650 | -0.015em | Subsection title |
| `lead` | 18 / 1.50 | 400 | -0.006em | Intro paragraph |
| `body` | 14 / 1.50 | 400 | 0 | Default body and UI copy |
| `body-small` | 13 / 1.45 | 400–500 | 0 | Dense rows, buttons, secondary UI copy |
| `label` | 12 / 1.30 | 600 | +0.06em | Uppercase labels, table heads, captions, badges |
| `code` | 12 / 1.60 | 400–600 | +0.01em | Logs, commands, IDs, inline code |

10 px and 11 px are not tokens. At 12 px, labels and table headers use weight 600 and body-like notes use 400–500; never use weight 300 at any size. Use sentence case for headings and body; uppercase only for short labels and machine status words. No synthetic bold or italic; use real weights.

Hero display scales by breakpoint: 88 px at ≥1440, 64 px at 1024–1439, 48 px at 640–1023, 32 px below 640. Preserve line-height and tracking ratios. All other tokens stay fixed; body copy must remain at least 14 px in long-form reading surfaces.

### 4.3 Rules

- No `font-size` below 12 px in shipped CSS, inline styles, SVG text, canvas labels or emails.
- Use underline for links; links are ink, not orange, unless the link is the one orange primary action on the view.
- Do not truncate a primary action label. For data tables, truncate the work name with an ellipsis and expose the full value in a title/expanded row.
- Inline code uses `code` size, a subtle surface/inset and hairline; do not use a saturated syntax theme. If syntax colours are required, stay within ink, ink-2, muted and accent.
- Selected text uses accent background with on-accent ink.

---

## 5. Logo and brand usage

### 5.1 Mark

**Optical Convergence / X-Focus:** four chamfered rays converge on an isolated diamond core. The rays are the agents; the core is the human principal. The mark is flat vector geometry with no embedded type.  
**ViewBox:** `0 0 120 120`. **Rays:** `#F4F4F5`. **Core:** `#FF4500`. **Minimum UI size:** 20 px; 16 px is reserved for favicon only with 1× verification. **Clear space:** at least 25% of the mark width on all sides.

```svg
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' fill='none' role='img' aria-label='KRX LAB'>
  <polygon points='60,51 69,60 60,69 51,60' fill='#FF4500'/>
  <g transform='rotate(-45 60 60)' fill='#F4F4F5'><polygon points='12,51 38,51 45,60 38,69 12,69'/></g>
  <g transform='rotate(45 60 60)' fill='#F4F4F5'><polygon points='12,51 38,51 45,60 38,69 12,69'/></g>
  <g transform='rotate(135 60 60)' fill='#F4F4F5'><polygon points='12,51 38,51 45,60 38,69 12,69'/></g>
  <g transform='rotate(225 60 60)' fill='#F4F4F5'><polygon points='12,51 38,51 45,60 38,69 12,69'/></g>
</svg>
```

**Tile (required on light backgrounds):** a `#09090B` rounded square with `1px solid #27272A` and radius `4px`; the mark sits centred with generous padding, typically 55–70% of the tile's edge. The tile stays dark in both themes. Do not place white rays directly on paper. Do not use a gradient, shadow or coloured glow behind the mark.

**Do not:** redraw the geometry; change the 45° rotations; enlarge or shrink the core relative to the rays; animate the mark; use the core as a status indicator; place text inside the mark; use a raster logo export. Single-ink reproduction (print, engraving) may render all shapes in one ink; geometry stays identical. The core is always `#FF4500` in colour digital UI; state is expressed by the state glyphs and labels, not by recolouring the logo.

### 5.2 Brand name in UI

The mark is the primary brand asset; a full lockup is not required in product chrome. When the name is set as text, use Inter 800, uppercase, tracking `+0.06em`: `KRX` in ink and `LAB` in accent only on dark surfaces or at display sizes ≥24 px bold. On light surfaces at UI sizes, set both words in ink. Do not set the brand name in mono except as system/path metadata.

---

## 6. Layout, space and surfaces

### 6.1 Rhythm and grid

- Base unit: **8 px**. Allowed spacing steps: 4, 8, 12, 16, 24, 32, 40, 48, 64, 96 px. Use 4 only for optical alignment; primary layout steps are multiples of 8.
- Breakpoints: **640 / 1024 / 1440 px**. Grid: 4 columns below 640, 8 columns at 640–1023, 12 columns at ≥1024. Column gap: 16 px compact, 24 px wide. Page gutters: 16 / 24 / 32 / 48 px across the same steps.
- Max content width: **1440 px**; long-form prose measure: **72ch**. App content is fluid inside the gutter; do not stretch tables beyond comfortable reading without a container.
- At widths below 640 px, nothing may require horizontal page scrolling. Wide tables scroll inside their own bordered region; never shrink body text below 12 px to fit.
- Desktop app shell: sidebar 232–256 px (target 240), top bar 56 px. Below 1024 px the sidebar collapses to a drawer/top-level navigation; do not use a permanently visible 56 px icon rail by default.
- Desktop controls: 36 px height. Touch/compact controls: 44 px minimum hit area; but the visual control may remain 36 px inside a 44 px target. Table rows: 40 px desktop, 48 px touch. Never reduce hit targets below 44 px on touch devices.

### 6.2 Surface grammar

- Flat surfaces: `bg` for the field, `surface` for raised/grouped panels, `inset` for evidence blocks. Use 1 px hairlines; no shadows or blur.
- Radii: `0` for tables, data cells, full-bleed sections and structural rules; `4` for controls, inputs, small tiles and feedback regions; `6` for panels, dialogs and cards. Nothing in UI exceeds 6 px except the square avatar/app tile whose radius is 20% by design.
- Strong borders (`line.strong`) are for inputs, focus containers, emphasis and interactive outlines; avoid a strong border on every card.
- Overlays: use a scrim and a `surface` panel with 1 px border. Do not fake elevation with shadows. Dialogs trap focus; drawers slide 120 ms; no bounce.
- Avoid nested cards more than one level. Inside a panel, use section headings and hairlines; do not put a card inside a card inside a card.
- Images, diagrams and evidence media: 1 px hairline, radius ≤4 px, caption in `label` style with source. No decorative stock photography, no gradient overlays, no glass captions. Data-bearing images must have alt text or a data-table equivalent.

---

## 7. Component grammar

### 7.1 State glyphs (canonical)

| State | Glyph | Label rule |
| --- | --- | --- |
| `QUEUED` | hollow diamond, 1 px ink outline | label in mono 600; ink |
| `RUNNING` | half-filled diamond: left half accent, right half transparent, 1 px accent border | label in mono 600; ink label, orange glyph |
| `VERIFIED` | solid ink diamond | label in mono 600; ink |
| `BLOCKED` | diamond outline with a 1 px diagonal slash | label in mono 600; ink |

Use a 9–10 px glyph with a 12 px label (minimum label size). Draw the diamond with `transform: rotate(45deg)`; build the running half-fill with a pseudo-element and `clip-path: inset(0 50% 0 0)`, not a decorative gradient. Labels are mandatory; never rely on colour or shape alone. The four states are the core status vocabulary; do not invent `IN PROGRESS`, `DONE`, `ERROR` or other labels without a product-specific spec. Additional domain states must reuse one of the four glyph patterns with an explicit label and no new colour.

### 7.2 Buttons and controls

- **Primary:** accent fill, `on-accent` label, 1 px accent border, radius 4, Inter 600 13 px, height 36 desktop / 44 touch, horizontal padding 14–16 px. One per view. Never white text.
- **Secondary:** transparent fill, 1 px `line.strong` border, ink label, same geometry. Hover/pressed use the `hover`/`active` alpha overlays, not new hues.
- **Text action:** ink label with underline; no container by default. Use for `Open evidence` and low-hierarchy actions.
- **Destructive:** never invent red. Use neutral secondary styling with explicit wording (`Delete firmware image`), then a confirmation gate with stated consequences. The final confirm may be the view's one orange action only after the gate is open.
- **Disabled:** `opacity: 0.55`; no colour shift; keep the label at ≥12 px and retain focus order only when the control is operable.
- **Focus:** visible 2 px accent ring with 2 px offset on neutral surfaces; on accent-filled controls use a 2 px ink ring with 2 px offset. Never remove focus outlines for mouse users.
- Buttons act immediately only for reversible, low-risk actions. Anything that changes production, deletes data or crosses a guardrail opens a human gate.

### 7.3 Forms and inputs

- Label above the field in 12 px uppercase mono 600; never use placeholder text as the label. Hint text and errors are 12–13 px and remain visible after typing.
- Field height 36 desktop / 44 touch; radius 4; 1 px `line` border; `bg` fill; 14 px Inter input text. Command/search fields may use JetBrains Mono 12–13 px.
- Focus: same ring as buttons. Invalid: 1 px accent border plus a blocked glyph and a plain-language message below; the error is never colour alone. No red error colour.
- Checkboxes and radios are square/diamond-aligned and ink-led; checked states need an internal mark, not colour only. Use native semantics where possible.

### 7.4 Navigation

- Selected navigation uses ink text, a subtle `active` fill and a 2 px ink left rail. **Do not use orange for selected navigation**; orange is reserved for live work and attention.
- Sidebar items: Inter 500 13 px, 36–44 px tall, radius 4; an index/serial number may be mono 12 px. Counts use small ink chips, not orange badges.
- Top bar: 56 px, 1 px bottom hairline, mono 12 px uppercase breadcrumb path, search, theme switch. Selected theme is ink background with `bg` text.
- Tabs: ink text with a 2 px ink underline for active; no pill tabs. Menus: surface + 1 px border, 12 px text, 32–36 px rows, no shadow.

### 7.5 Tables, logs and data

- Table header: JetBrains Mono 12 px uppercase 600, ink-2, bottom hairline; row height 40 desktop / 44–48 touch; no zebra striping, no vertical grid lines by default, no shadows.
- Primary work name: Inter 13 px / 500 ink. Run IDs, agent IDs, stages, elapsed time: JetBrains Mono 12 px; numbers tabular. Align numeric columns to the right.
- Gate row: `accent.tint` fill and 3 px accent left rail. Selected/hover row: `active`/`hover` ink alpha. Do not use orange for ordinary row selection.
- Logs and raw output live in dark inset blocks with JetBrains Mono 12 px, line-height 1.6, `#F4F4F5` text, `#A1A1AA` secondary. Keep lines short; wrap or allow horizontal scroll inside the inset, never on the page. No terminal decoration, scanlines or glow.
- Timestamps use 24-hour `HH:MM:SS` in operational UI and ISO 8601 in exported data; durations use `mm:ss` or `hh:mm:ss`. Never show fake progress or rounded-up completion.

### 7.6 Human gate (HITL)

- A gate is an inline stop-the-line block in the main content column, full width of that column. Use a modal only when the decision must block navigation or the surrounding context is unsafe.
- Anatomy: `surface` background, 1 px border, radius 4–6, 3 px accent left rail; a 12 px mono uppercase label `HUMAN DECISION REQUIRED` with a 6–7 px accent square; a 22 px Inter 700 title; reason in 13 px ink-2; run/agent/time metadata in mono 12 px ink-2; actions row.
- Actions: one orange primary decision, one neutral secondary (`Reject` / `Hold`), one text action `Open evidence`. Evidence must be reachable before the decision. The gate owns the one solid orange action for the view.
- Gate rows in tables use `accent.tint` plus the 3 px rail; never turn the whole page orange. Do not auto-dismiss a gate, and do not show it as a toast.

### 7.7 Feedback, overlays and edge states

- Notifications: prefer inline status rows over toasts. If a toast is necessary, use `surface` + 1 px border + 3 px accent rail for attention, 12–13 px copy, no shadow; auto-dismiss only for non-critical confirmations.
- Dialogs: scrim, `surface` panel, 1 px border, radius 6, 24 px padding, title 24 px Inter 700, body 14 px; no close-on-backdrop-click for destructive confirmations. Close control hit area ≥44 px.
- Tooltips/popovers: `surface` + 1 px `line.strong` border, 12–13 px text, radius 4–6; no shadow, no blur. Tooltips supplement visible labels; they never replace them.
- Empty states: one factual sentence, one action; no illustrations. Loading: static ink-alpha skeleton or determinate bar; no gradient shimmer. Errors: what failed, where, what to do next; use the blocked glyph and ink text, not a new colour.

### 7.8 Charts and data visualization

- Background `bg` or `surface`; gridlines 1 px `line`; axes/labels mono 12 px; no gradients, 3D, drop shadows or decorative fills.
- Use ink for primary data, accent for the live/selected series, and ink-alpha (≈0.35) for secondary series. No more than two data hues plus alpha steps. Direct labels where possible; legends are a last resort and must be 12 px.
- Every chart has a table or textual summary equivalent. Red/green status colours are not available; use labelled markers and the four-state vocabulary.

---

## 8. Interaction, motion and accessibility

- Duration: 120 ms for hover/press, 160 ms for reveal, 220 ms for overlay enter/exit. Easing: ease-out. Animate only opacity, transform and colour; no parallax, glitch, scanline, blinking, pulsing or looping decoration. Respect `prefers-reduced-motion: reduce` by removing non-essential motion.
- All interactive elements must be keyboard reachable with a visible focus style. Use semantic `button`, `a`, `input`, `label`, `table`; ARIA only when native semantics are insufficient. Live status changes use `aria-live='polite'`; gates use an appropriate alert/dialog pattern.
- Touch targets are at least 44 × 44 px. Text resizing to 200% and 320 px reflow must not clip content or hide actions.
- Do not disable pinch zoom, hide labels on focus or communicate state through colour only. Preserve system cursor and text selection. Contrast the orange pairs exactly as specified in §3.4.

---

## 9. Content and voice

- Write direct, factual UI copy in English; localise without changing tone. Use sentence case for headings and body, uppercase only for short labels and machine status words.
- Buttons are verb + object: `Approve decision`, `Open evidence`, `Start run`, `Reject`. Do not use `Submit`, `OK`, `Go` or unlabeled icons.
- Use the canonical status words: `QUEUED`, `RUNNING`, `VERIFIED`, `BLOCKED`; gate label: `HUMAN DECISION REQUIRED`. Use `agent:<name>` and run IDs such as `4f2a-91` in mono.
- Do not anthropomorphise agents (`thinking`, `wants`, `decided`); state what the system is doing and what evidence exists. No emoji, roleplay, fake logs or invented percentages.
- Every displayed number must identify its source and time window. Distinguish live data, cached data and demo data. Demo data is labelled `DEMO DATA`.
- Errors say what failed, what was preserved, and the next action. Destructive confirmations name the object and consequence, not 'Are you sure?'.

---

## 10. Theme policy and implementation order

- **Operational surfaces** (apps, consoles, dashboards, admin tools): dark default. **Reading surfaces** (documentation, long-form sites, print-oriented views): light manual default. Each product may declare its own default, but both themes must be implemented and remain visually equivalent in hierarchy.
- Persist the user's theme choice; respect `prefers-color-scheme` when no choice is stored. Do not flash the wrong theme. Do not recolor logo, illustrations or status glyphs into a different semantic system for light mode.
- Build in this order: semantic tokens → type ramp → app shell/grid → state glyphs + buttons + inputs → tables/gate → overlays/charts → accessibility and responsive checks. The style card is a visual cross-check, not a pixel spec for a page.
- Source of truth order: **this file → companion style card → fonts/logo assets**. If a design question is not covered here, choose the quieter, flatter, more legible option; do not invent a new colour or ornament.

---

## 11. Definition of done (agent checklist)

- [ ] No visible text below 12 px; 12 px labels and table headers use weight 600, body-like 12 px text uses 400–500, and all text meets contrast.
- [ ] Only the eight base hex values plus alpha variants exist in the implementation; no extra semantic hues.
- [ ] Inter/JetBrains Mono split is correct; fonts are self-hosted; numbers use tabular figures.
- [ ] Mark SVG matches §5 exactly; light surfaces use the dark tile; minimum mark size respected.
- [ ] Both dark and light themes render; selected navigation is ink; one solid orange action per view.
- [ ] Open human gate owns the orange action; gate anatomy, evidence access and state labels are present.
- [ ] State glyphs are distinguishable by shape and pattern as well as label; no colour-only status.
- [ ] No gradients, shadows, blur, glass or decorative HUD elements.
- [ ] Focus rings visible; touch targets ≥44 px; keyboard path complete; reduced-motion behaviour verified.
- [ ] Layout works at 320, 768 and 1440 px without page-level horizontal scroll; long tables scroll inside their region.
- [ ] No fake telemetry; demo data labelled; empty/loading/error states specified.
- [ ] If a requirement cannot be met without breaking these rules, stop and report the conflict instead of inventing a new colour, size or ornament.

---

**Change log:** 1.0.0 — unified KRX LAB UI contract; replaces earlier selection notes and demos as the normative style source; 12 px readability floor; explicit state grammar, orange hierarchy and cross-product layout rules.
