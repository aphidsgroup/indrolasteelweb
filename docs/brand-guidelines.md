# Indrola Steel — Brand Colour, Typography & Design System Guidelines

> **Grounded in direct pixel sampling from authentic `indrolasteel.in` logo assets (`indrola-logo-new-1.png` & `logo-indrola.png`).**

---

## 1. Colour System & Tokens

### Core Brand Palette (Sampled Directly from Original Logo)

| Token Name | CSS Variable | Hex | RGB | Origin & Usage |
|---|---|---|---|---|
| **Indrola Green** | `--indrola-green` | `#2F5E2B` | `47, 94, 43` | Exact dominant oval fill from original PNG logo (7,216 pixels). Brand badges, secondary headers, technical accents. |
| **Deep Forest Green** | `--indrola-forest` | `#103D20` | `16, 61, 32` | Structural dark green bands, conversion section, footer background. |
| **Brand Yellow** | `--indrola-yellow` | `#F8CE03` | `248, 206, 3` | Exact dominant lettering yellow from original logo (929 pixels). Primary CTAs, active nav markers, diagonal rib callouts. **Always pair with `#141917` dark ink.** |
| **Logo Gold** | `--indrola-gold` | `#F5AE08` | `245, 174, 8` | Warm bevel gold sampled from `logo-indrola.png`. Hover states, subtle metallic accents, featured grade tag border. |
| **Industrial Charcoal** | `--ink-charcoal` | `#141917` | `20, 25, 23` | Hero canvas, primary display ink, dark engineering bands, high-contrast body text. |
| **Slate Carbon** | `--ink-slate` | `#242B28` | `36, 43, 40` | Secondary dark surfaces, table headers, subtle rules on dark backgrounds. |
| **Steel Silver** | `--steel-silver` | `#B8C0C5` | `184, 192, 197` | Secondary text on dark surfaces, technical drawing lines, CAD tick marks. |
| **Graphite Muted** | `--ink-muted` | `#4B5650` | `75, 86, 80` | Body secondary copy on light surfaces (WCAG AA contrast > 7:1 on `#F5F7F5`). |
| **Pure White** | `--surface-white` | `#FFFFFF` | `255, 255, 255` | Primary clean cards, data tables, spec sheets. |
| **Off White** | `--surface-off` | `#F5F7F5` | `245, 247, 245` | Subtle green-tinted architectural canvas background. |
| **Hairline Rule** | `--border-rule` | `#D7DDD8` | `215, 221, 216` | Crisp 1px architectural dividers replacing heavy shadows. |

### Recommended Visual Distribution
- **~50%** Pure White & Off White (`#FFFFFF`, `#F5F7F5`) — clarity, spec legibility, architectural calm
- **~25%** Deep Forest & Indrola Green (`#103D20`, `#2F5E2B`) — authentic heritage, authority
- **~15%** Charcoal & Industrial Photography (`#141917`, dark steel surfaces) — cinematic strength
- **~10%** Brand Yellow & Gold (`#F8CE03`, `#F5AE08`) — surgical high-impact CTAs & rib markers

### Contrast Compliance (WCAG 2.1 AA/AAA)
- `#141917` on `#F8CE03` → **12.1:1** (AAA)
- `#141917` on `#F5F7F5` → **16.5:1** (AAA)
- `#FFFFFF` on `#103D20` → **12.4:1** (AAA)
- `#FFFFFF` on `#2F5E2B` → **7.7:1** (AAA)
- `#F8CE03` on `#141917` → **12.1:1** (AAA)
- `#4B5650` on `#FFFFFF` → **7.5:1** (AAA)

---

## 2. Typography System

Strictly limited to **two complementary English families** + **one professional Tamil family**, loaded via `next/font/google`:

1. **Display / Industrial Headings:** `Barlow Condensed` (weights `500, 600, 700, 800`)
   - Condensed, architectural, authoritative — mirrors stamped steel mill typography and structural blueprints.
   - Tight negative tracking (`-0.02em` to `-0.03em`) on hero display titles; uppercase micro-labels tracked `+0.12em` to `+0.16em`.
2. **Body / Technical UI / Data Tables:** `IBM Plex Sans` (weights `400, 500, 600, 700`)
   - Engineering-grade legibility, crisp tabular numerals (`font-variant-numeric: tabular-nums`) for IS 1786 tables, weights, and calculator readouts.
3. **Tamil Localisation:** `Noto Sans Tamil` (weights `400, 500, 600, 700`)
   - Clean, balanced Tamil glyph rendering tuned for Tamil Nadu construction professionals and homeowners.

---

## 3. Graphic Language — "The Diagonal Rib"

Derived directly from the transverse diagonal ribs on Indrola TMT reinforcement bars:
- **Chamfer / Diagonal Angle:** `14°–16°` structural diagonal accent bars, rule ends, and subtle section transitions.
- **Border Radius Policy:** Sharp industrial precision (`0px` to `2px` for cards, buttons, tables, inputs). No bubbly pill buttons or excessive rounded boxes.
- **Elevation Policy:** Hairline `1px` rules (`#D7DDD8` light / `rgba(255,255,255,0.12)` dark) and colour-value contrast instead of drop shadows.
- **Technical Annotations:** Small monospace-styled uppercase spec indexes (`IS 1786:2008`, `Ø 6–25 MM`, `SEC. 04`, `COIMBATORE · EST. 2003`).
- **Motion Signature:** Deliberate hydraulic precision (`cubic-bezier(0.22, 1, 0.36, 1)`) — subtle reveal, zero bounce, full `prefers-reduced-motion` support.
