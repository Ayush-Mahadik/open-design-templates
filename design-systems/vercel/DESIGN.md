# Vercel Design System

> Category: Developer Tools & Platforms
> Black and white precision. Geist font system with aggressive negative letter-spacing. Shadow-as-border technique replaces traditional borders throughout. The design is so restrained it borders on philosophical — every unnecessary token stripped away until only structure remains.

## 1. Visual Theme & Atmosphere

Vercel's website is the visual thesis of developer infrastructure made invisible. The page is overwhelmingly white with near-black text, creating a gallery-like emptiness where every element earns its pixel. This isn't minimalism as decoration — it's minimalism as engineering principle. Geist Sans uses aggressive negative letter-spacing at display sizes, creating headlines that feel compressed, urgent, and engineered like code minified for production.

What distinguishes Vercel from other monochrome design systems is its shadow-as-border philosophy. Instead of traditional CSS borders, Vercel uses `box-shadow: 0px 0px 0px 1px rgba(0,0,0,0.08)` — a zero-offset, zero-blur, 1px-spread shadow that creates a border-like line without box model implications.

**Key Characteristics:**
- Geist Sans with extreme negative letter-spacing (-2.4px at display sizes)
- Geist Mono for code and technical labels with OpenType ligatures
- Shadow-as-border technique: `box-shadow 0px 0px 0px 1px` replaces traditional borders
- Multi-layer shadow stacks for nuanced depth
- Near-pure white canvas with `#171717` text
- Workflow-specific accent colors: Ship Red (`#ff5b4f`), Preview Pink (`#de1d8d`), Develop Blue (`#0a72ef`)

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Vercel Black** | `#171717` | Primary text, headings, dark surfaces |
| **Pure White** | `#ffffff` | Page background, card surfaces, button text |
| **True Black** | `#000000` | Code/console contexts |
| **Gray 600** | `#4d4d4d` | Secondary text, descriptions |
| **Gray 500** | `#666666` | Tertiary text, muted links |
| **Gray 400** | `#808080` | Placeholder text, disabled states |
| **Gray 100** | `#ebebeb` | Borders, dividers |
| **Gray 50** | `#fafafa` | Subtle surface tint |
| **Link Blue** | `#0072f5` | Primary link color |
| **Focus Blue** | `hsla(212, 100%, 48%, 1)` | Focus ring on interactive elements |
| **Ship Red** | `#ff5b4f` | Production workflow step |
| **Preview Pink** | `#de1d8d` | Preview workflow step |
| **Develop Blue** | `#0a72ef` | Development workflow step |

### Console Colors
| Role | Hex |
|------|-----|
| Console Blue | `#0070f3` |
| Console Purple | `#7928ca` |
| Console Pink | `#eb367f` |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Geist', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
font-family: 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
```
```html
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
```

**Type Scale (px):**
```
7 · 12 · 13 · 14 · 16 · 18 · 20 · 24 · 32 · 40 · 48
```

**Display Hero (48px):** Geist weight 600, line-height 1.00-1.17, letter-spacing -2.4px
**Section Heading (40px):** Geist weight 600, line-height 1.20, letter-spacing -2.4px
**Card Title (24px):** Geist weight 600, line-height 1.33, letter-spacing -0.96px
**Body Large (20px):** Geist weight 400, line-height 1.80, letter-spacing normal
**Body (16px):** Geist weight 400, line-height 1.50
**Caption (12px):** Geist weight 400-500, line-height 1.33
**Mono Body (16px):** Geist Mono weight 400, line-height 1.50

### Three-Weight System
- **400** (read): Body, descriptions
- **500** (interact): Navigation links, emphasized text
- **600** (announce): Headlines, section titles

## 4. Component Stylings

### Buttons

**Primary Dark**
```css
background: #171717;
color: #ffffff;
padding: 8px 16px;
border-radius: 6px;
font: 500 14px Geist;
border: none;
```
```css
:hover { opacity: 0.85; }
```

**Primary White (Shadow-bordered)**
```css
background: #ffffff;
color: #171717;
padding: 0px 6px;
border-radius: 6px;
box-shadow: rgb(235, 235, 235) 0px 0px 0px 1px;
font: 500 14px Geist;
```
```css
:hover { background: #171717; color: #ffffff; }
```

**Pill Badge**
```css
background: #ebf5ff;
color: #0068d6;
padding: 0px 10px;
border-radius: 9999px;
font: 500 12px Geist;
```

### Cards & Containers
```css
background: #ffffff;
box-shadow: rgba(0,0,0,0.08) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 2px, rgba(0,0,0,0.04) 0px 8px 8px -8px, #fafafa 0px 0px 0px 1px;
border-radius: 8px;
```
```css
:hover { box-shadow: rgba(0,0,0,0.08) 0px 0px 0px 1px, rgba(0,0,0,0.06) 0px 4px 4px, rgba(0,0,0,0.04) 0px 12px 12px -8px, #fafafa 0px 0px 0px 1px; }
```

### Navigation
```css
background: #ffffff;
box-shadow: rgba(0,0,0,0.08) 0px 0px 0px 1px;
position: sticky;
top: 0;
z-index: 100;
```
- Links: Geist 14px weight 500, `#171717`
- CTA: Dark pill button ("Start Deploying") right-aligned

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Grid | 12-column |
| Max-width | 1200px |
| Border radius scale | 2px · 4px · 6px · 8px · 12px · 9999px |
| Section spacing | 80px desktop, 48px mobile |

### Spacing Scale
Base unit: 8px. Notable: jumps from 16px to 32px — no 20px or 24px in primary scale.

## 6. Depth & Elevation

| Level | Shadow |
|-------|--------|
| **Flat** | None |
| **Ring (Border)** | `rgba(0,0,0,0.08) 0px 0px 0px 1px` |
| **Subtle Card** | Ring + `rgba(0,0,0,0.04) 0px 2px 2px` |
| **Full Card** | Ring + Subtle + `rgba(0,0,0,0.04) 0px 8px 8px -8px` + inner `#fafafa` ring |
| **Focus** | `2px solid hsla(212, 100%, 48%, 1)` outline |

**Shadow Philosophy:** Multi-value shadow stacks where each layer has a distinct purpose: border ring, subtle elevation, ambient depth, inner glow. The inner `#fafafa` ring is what gives Vercel cards their subtle inner glow.

## 7. Do's and Don'ts

### ✅ Do
- Use Geist Sans with aggressive negative letter-spacing at display sizes (-2.4px at 48px)
- Use shadow-as-border (`0px 0px 0px 1px rgba(0,0,0,0.08)`) instead of traditional CSS borders
- Keep the color palette achromatic — grays from `#171717` to `#ffffff` are the system
- Use `#171717` instead of `#000000` for primary text
- Apply multi-layer shadow stacks for cards
- Enable OpenType ligatures on Geist text

### ❌ Don't
- Use positive letter-spacing on Geist Sans — it's always negative or zero
- Use weight 700 (bold) on body text — 600 is the maximum for headings
- Use traditional CSS `border` on cards — use the shadow-border technique
- Introduce warm colors (oranges, yellows) into the UI chrome
- Apply workflow accent colors decoratively — they mark pipeline stages only
- Use pill radius (9999px) on primary action buttons — pills are for badges/tags only