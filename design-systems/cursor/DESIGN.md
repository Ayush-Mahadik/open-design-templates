# Cursor Design System

> Category: Developer Tools & Platforms
> Sleek dark interface with warm cream tones, CursorGothic display font, and jjannon serif for body. The aesthetic is premium code-editor meets old-paper warmth — not cold dark mode, but cozy dark mode.

## 1. Visual Theme & Atmosphere

Cursor's website is warm minimalism meeting code-editor elegance. The entire experience is built on a warm off-white canvas with dark warm-brown text — not pure black, not neutral gray, but a deeply warm near-black with a yellowish undertone that evokes old paper and craft. This warmth permeates every surface. The three-font system (gothic display, serif body, mono code) gives Cursor one of the most typographically rich palettes in developer tooling.

**Key Characteristics:**
- CursorGothic with aggressive negative letter-spacing for compressed display headings
- jjannon serif for body text with OpenType contextual swash alternates
- berkeleyMono for code and technical labels
- Warm off-white background (`#f2f1ed`) instead of pure white — the entire system is warm-shifted
- Accent orange `#f54e00` for brand highlight and links
- oklab-space borders at various alpha levels for perceptually uniform edge treatment
- Pill-shaped elements with full-pill radius

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#f2f1ed` | Page background (warm cream) |
| **Cursor Dark** | `#26251e` | Primary text, headings (warm near-black) |
| **Surface 300** | `#ebeae5` | Button backgrounds, card fills |
| **Surface 400** | `#e6e5e0` | Secondary surfaces |
| **Surface 500** | `#e1e0db` | Tertiary button background |
| **Pure White** | `#ffffff` | High-contrast elements |
| **Accent Orange** | `#f54e00` | Brand accent, primary CTAs, links |
| **Gold** | `#c08532` | Secondary accent, premium highlights |
| **Error** | `#cf2d56` | Warm crimson error states |
| **Success** | `#1f8a65` | Muted teal-green success states |
| **Border** | `rgba(38, 37, 30, 0.1)` | Warm brown at 10% alpha |
| **Border Medium** | `rgba(38, 37, 30, 0.2)` | Warm brown at 20% alpha |
| **Text Muted** | `rgba(38, 37, 30, 0.55)` | Secondary text, descriptions |

### Timeline / Feature Colors
| Role | Hex |
|------|-----|
| Thinking | `#dfa88f` |
| Grep | `#9fc9a2` |
| Read | `#9fbbe0` |
| Edit | `#c0a8dd` |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
```
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

**Type Scale (px):**
```
11 · 12 · 14 · 16 · 19 · 22 · 26 · 36 · 72
```

**Display (72px):** Inter weight 400, line-height 1.10, letter-spacing -2.16px
**Section Heading (36px):** Inter weight 400, line-height 1.20, letter-spacing -0.72px
**Sub-heading (26px):** Inter weight 400, line-height 1.25, letter-spacing -0.325px
**Body (16px):** Inter weight 400, line-height 1.50
**Caption (11px):** Inter weight 400-500, line-height 1.50
**Mono (12px):** JetBrains Mono, line-height 1.67

## 4. Component Stylings

### Buttons

**Primary (Warm Surface)**
```css
background: #ebeae5;
color: #26251e;
padding: 10px 14px;
border-radius: 8px;
font: 400 14px Inter;
border: none;
cursor: pointer;
transition: color 0.15s ease;
```
```css
:hover { color: #cf2d56; }
:focus { box-shadow: rgba(0,0,0,0.1) 0px 4px 12px; }
```

**Ghost (Transparent)**
```css
background: rgba(38, 37, 30, 0.06);
color: rgba(38, 37, 30, 0.55);
padding: 6px 12px;
border-radius: 8px;
border: none;
```

**Pill Tag**
```css
background: #e6e5e0;
color: rgba(38, 37, 30, 0.6);
padding: 3px 8px;
border-radius: 9999px;
font: 400 14px Inter;
```

### Cards
```css
background: #e6e5e0;
border: 1px solid rgba(38, 37, 30, 0.1);
border-radius: 8px;
padding: 24px;
```

**Elevated Card**
```css
box-shadow: rgba(0,0,0,0.14) 0px 28px 70px, rgba(0,0,0,0.1) 0px 14px 32px, rgba(38, 37, 30, 0.1) 0px 0px 0px 1px;
```

### Inputs
```css
border: 1px solid rgba(38, 37, 30, 0.1);
border-radius: 8px;
padding: 10px 14px;
font: 400 16px Inter;
background: transparent;
```
```css
:focus { border-color: rgba(38, 37, 30, 0.2); outline: none; }
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Grid | 12-column |
| Max-width | 1200px |
| Gutters | 24px |
| Border-radius scale | 2px · 4px · 8px · 9999px |
| Section spacing | 80px desktop, 48px mobile |

### Spacing Scale
Base 8px. Fine scale (sub-8px): 1.5px, 2px, 2.5px, 3px, 4px, 5px, 6px.

## 6. Depth & Elevation

| Level | Shadow |
|-------|--------|
| **Flat** | None |
| **Border Ring** | `rgba(38, 37, 30, 0.1) 0px 0px 0px 1px` |
| **Border Medium** | `rgba(38, 37, 30, 0.2) 0px 0px 0px 1px` |
| **Ambient** | `rgba(0,0,0,0.02) 0px 0px 16px, rgba(0,0,0,0.008) 0px 0px 8px` |
| **Elevated Card** | `rgba(0,0,0,0.14) 0px 28px 70px, rgba(0,0,0,0.1) 0px 14px 32px` |

**Shadow Philosophy:** Borders use perceptually uniform oklab color space. Elevation shadows use dramatically large blur values (28px, 70px) with moderate opacity — cards feel like the page gently opened a space for them.

## 7. Do's and Don'ts

### ✅ Do
- Use warm tones — `#f2f1ed` background, `#26251e` text, never pure white/black for primary surfaces
- Apply orange (`#f54e00`) as the singular brand accent on CTAs and links
- Use JetBrains Mono for code/technical labels
- Add subtle warm tint to white backgrounds
- Keep CursorGothic tracking tight at display sizes

### ❌ Don't
- Use pure black (`#000000`) for text — always `#26251e`
- Use clinical red for errors — use warm crimson `#cf2d56`
- Apply gradient to anything other than hero sections
- Use more than two font weights on a single screen
- Skip the oklab border technique — it creates organic, consistent edges