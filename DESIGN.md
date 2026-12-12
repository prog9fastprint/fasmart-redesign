# Fasmart Design System (`DESIGN.md`)

**Visual Direction:** Editorial Industrial / Freight Manifest  
**Source of Truth:** [assets/site.css](assets/site.css) · [assets/motion-init.js](assets/motion-init.js) · [assets/site.js](assets/site.js)

This document defines the visual language established in the Fasmart homepage redesign (`body[data-page="home"]`) so future updates to `import/`, `export/`, and `import/portfolio/` share one cohesive B2B trade identity.

---

## 1. Design Principles

1. **Architectural Structure Over Generic Cards**  
   Use asymmetric grids (`1.06fr / 0.94fr`, `1.35fr / 0.65fr`, `0.38fr / 0.62fr`, `0.76fr / 1.24fr`) separated by crisp `1px` hairlines instead of uniform rounded card grids.
2. **Unobstructed Photography**  
   Keep operational photography (container terminals, Guangzhou warehouse, Indonesian export containers) cleanly framed next to copy panels rather than burying text directly over busy images.
3. **High-Contrast Editorial Cadence**  
   Alternate between Obsidian Dark (`#0C0C0B` / `#0D0D0C`), Warm Architectural Cream (`#FFFDF7`), Warm Stone (`#F4EFE2`), and Maritime Navy (`#0F1A28`), anchored by Signal Gold (`#F1C243`).
4. **Immediate First Paint**  
   Never hide above-the-fold hero or primary content at `opacity: 0` waiting for JS/CDN hydration.

---

## 2. Color Tokens

| Role | Token / Hex | Usage |
|---|---|---|
| Primary Light Surface | `#FFFDF7` | Page background (`.fg`), light sections (`#business`, `#why`, `#contact`) |
| Warm Stone Band | `#F4EFE2` | Export capabilities (`.ex-capabilities`) |
| Elevated Light Input | `#FFFFFF` / `#FFFDF9` | Contact form canvas (`.hm-contact-form-panel`) & form inputs |
| Obsidian Dark Surface | `#0C0C0B` / `#0D0D0C` / `#0F0F0F` | Hero, Corridor Monument, Partner Stories, Footer (`#0A0A09`) |
| Dark Panel / Schematic | `#131312` / `#141412` / `#1B1A17` | Hero dispatch bar, trade corridor schematic, active tabs |
| Maritime Navy | `#0F1A28` | Export dossier surface (`.hm-dossier--reverse`) |
| Signal Gold (Primary) | `#F1C243` | Primary CTAs (`.bg`), active indicators, corridor accents, express callback panel |
| Signal Gold (Hover) | `#D99E16` | Primary CTA hover state |
| Ink Primary (Light) | `#171717` | Headings, primary text, structural `1px` frames & borders |
| Body Copy (Light) | `#3F4555` | `.tx` paragraphs, ledger descriptions |
| Secondary / Muted (Light) | `#5E6575` / `#667085` | `.slate`, directory labels |
| Gold Tag Text (Light) | `#7A5C14` | `.hm-tag` uppercase section labels |
| Ink Primary (Dark) | `#FFFDF7` | Headings and active controls on dark surfaces |
| Body Copy (Dark) | `#D8D3C9` / `#D6D1C8` / `#C4BFB6` | Intro & descriptions on dark surfaces |
| Hairline Divider (Light) | `#D8D0BE` / `#D3CAB6` | Row/column dividers inside `#FFFDF7` and `#F4EFE2` |
| Hairline Divider (Dark) | `rgba(255, 253, 247, 0.12–0.18)` | Structural borders on dark sections |

---

## 3. Typography & Scale

- **Display & Headings (`h1`, `h2`, `h3`):** `'Plus Jakarta Sans', 'Inter', sans-serif`, `letter-spacing: -0.03em` to `-0.04em`, `font-weight: 700–800`.
  - Hero `h1` (`.trade-hero-copy h1`) uses weight 700, `clamp(2.6rem, 4.35vw, 4rem)` and a line height of 1.09. Chinese headings use normal tracking and a line height of 1.2.
  - Section `h2` (`.hm-section-head h2`, `.hm-pillars-rail h2`, `.hm-contact-head .contact-heading`): `clamp(2.15rem, 3.6–4.1vw, 3.9rem)`.
  - Dossier `h3` (`.hm-dossier-copy h3`): `clamp(1.85rem, 2.9vw, 2.75rem)`.
- **Body (`body`, `.tx`):** `'Inter', Arial, sans-serif`, `17px` / `line-height: 1.7` on `.tx`, `text-wrap: pretty` on descriptions.
- **Monospace Metadata:** `ui-monospace, Menlo, monospace` with `font-variant-numeric: tabular-nums` and `letter-spacing: 0.08em–0.16em` for route codes (`CN · GZ`, `ID · 6 HUBS`) and counters (`01 / 10`).
- **Container:** `.w` (`max-width: 1920px`, `padding-inline: clamp(16px, 3vw, 56px)`).

---

## 4. Radius & Elevation

- **Structural Containers (`border-radius: 0`):** `.site-submenu`, `.hm-dispatch`, `.hm-dossier`, `.hm-schematic`, `.hm-contact-desk`, `.hm-quick-panel`, `.hm-contact-form-panel`. Framed by `1px solid` borders instead of drop shadows.
- **Interactive Controls (`border-radius: 4px`):** `.bg`, `.bo`, `.hin`, `.qin`, `.fld input/textarea`, `.need-chip`, `.hm-pillar-icon`, `.hm-channel-arrow`, `.site-language`, `.site-contact-cta`, `.site-nav-toggle`.

---

## 5. Core Section Patterns

| Pattern | Classes | Structure |
|---|---|---|
| **Global Header Rail** | `.site-header`, `.site-nav`, `.site-submenu`, `.site-language` | Sticky `68px` obsidian rail (`is-scrolled` deepened surface), `1px`-partitioned center nav compartments with `2px` `#F1C243` top active rail, `radius: 0` manifest dropdown (`01–02`), quiet `#141412` locale switcher with gold bottom indicator, and single Signal Gold CTA (`↗`) + full-bleed mobile manifest drawer |
| **Section Tag** | `.hm-tag` / `.hm-tag--dark` | Uppercase `0.78rem` label with `1.5rem × 2px` `#F1C243` bar (`::before`) |
| **Asymmetric Masthead** | `.hm-section-head` | `1.35fr / 0.65fr` header with bottom `1px solid #171717` rule and vertical aside divider |
| **Cinematic Hero** | `.trade-hero-stage`, `.trade-hero-copy`, `.trade-hero-media` | All four public pages use an obsidian copy panel fading into edge-to-edge photography. At 900px and below, the image moves below the copy and the fade runs vertically. |
| **Docked Dispatch Bar** | `.hm-dispatch`, `.hm-dispatch-tabs` | The homepage quote link targets `#trade-quote` directly below the hero, with a `0.38fr / 0.62fr` channel switcher and inline quote input. |
| **Illustrated Services** | `.hm-ledger-band`, `.hm-ledger-grid` | Three columns on `#FFFDF7` with gold and ink illustrations and hairline dividers. At 900px and below, each illustration sits beside its description in a separate row. |
| **Editorial Dossier** | `.hm-dossier`, `.hm-dossier--reverse` | Alternating full-width photo + dark/navy copy blocks (`1.25fr / 0.75fr` and `0.75fr / 1.25fr`) |
| **Corridor Monument** | `.hm-monument-band`, `.hm-schematic` | Full-bleed `#0C0C0B` proof block pairing 20-year Fastprint Group heritage with `Guangzhou ⇄ 6 Indonesia Cities` schematic |
| **Sticky Ruled Ledger** | `.hm-pillars-layout`, `.hm-pillars-rail`, `.hm-pillar-row` | Sticky left heading (`0.38fr`) + 4 full-width horizontal ruled rows (`0.62fr`) |
| **Spotlight Stage + Index** | `.hm-stories-stage`, `.hm-spotlight-deck`, `.hm-stories-index` | Display quote stage (`1.35fr`) paired with scrollable 10-role Dispatch Index (`0.65fr`) |
| **Architectural Trade Desk** | `.hm-contact-head`, `.hm-contact-desk`, `.hm-quick-panel` | Direct channel directory (`WhatsApp ↗`, `Email ↗`) above a `1px`-framed split of `#F1C243` Express Callback + `#FFFFFF` Form Canvas |

---

## 6. Motion System (`Precision Freight Dispatch`)

- **Library & Easing:** `motion@12` (`animate`, `scroll`, `hover`, `press`) using `easeOutExpo = [0.16, 1, 0.3, 1]`.
- **Header Scroll Progress:** `2px` `#F1C243` progress bar pinned to the bottom of `<header>`.
- **Viewport-Gated Corridor Pulse:** `.hm-hero-corridor` and `.hm-schematic` animate only while `data-in-view="true"` via `IntersectionObserver`.
- **Shared-Element Sliding Rail:** `.hm-tab-indicator` animates `x` and `width` across `.hero-tab` buttons (`280ms`).
- **Scroll Parallax + Safe Hover:** `.hm-dossier-media img` uses `scroll()` `y: ["-4.5%", "4.5%"]` while hover zoom uses CSS `scale: 1.035` so transforms never collide. Directory rows (`.hm-channel-row`) translate child elements rather than shifting the hitbox.
- **Directional Spotlight Transition:** `fasmart:story-change` passes `{ index, direction }` so quote transitions slide along the navigation direction (`x: [dir * 20, 0]`, `opacity`, `blur(3px) → 0`).
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Disables corridor loops, scroll parallax, blur, and spatial travel while preserving quick opacity/color state feedback (`150–160ms`).

---

## 7. Multi-Page Consistency Checklist

When bringing `import/index.html`, `export/index.html`, or `import/portfolio/index.html` into alignment:
1. Reuse `.hm-tag`, `.hm-section-head`, `.hm-pillar-row`, and `4px` control radii rather than introducing rounded shadow cards.
2. Keep `data-t*` attributes intact and synced across `i18n/en.json`, `i18n/id.json`, and `i18n/zh.json`.
3. Verify zero horizontal overflow (`overflowX: false`) at `1440×900` and `390×844` in EN, ID, and ZH, plus `prefers-reduced-motion: reduce`.
