# Figma Design System

> Category: Design & Productivity
> Vibrant multi-color hero gradients (green, yellow, purple, pink) on a strictly monochrome interface chrome. Variable font with unusual weight stops (320-540), pill-shaped interactive elements, and dashed focus outlines echoing the Figma editor itself.

## 1. Visual Theme & Atmosphere

Figma's interface is the design tool that designed itself. The page presents a fascinating duality: the interface chrome is strictly black-and-white, while the hero section and product showcases explode with vibrant multi-color gradients. Figma's marketing page is essentially a white gallery wall displaying colorful art.

The custom variable font (figmaSans) modulates between razor-thin (weight 320) and bold (weight 700) with stops at unusual intermediates (330, 340, 450, 480, 540) — most type systems never explore these weights. This granular control creates hierarchy through micro-differences rather than blunt "regular vs bold."

Pill (50px radius) and circular (50%) button geometry creates an organic, tool-palette feel. The dashed-outline focus indicator deliberately echoes selection handles in the Figma editor itself.

**Key Characteristics:**
- Strictly black-and-white interface chrome — color exists only in product content
- Variable font with unusual weight stops: 320, 330, 340, 450, 480, 540, 700
- Pill (50px) and circular (50%) button geometry for all interactive elements
- Dashed 2px focus outlines — signature accessibility pattern referencing editor handles
- Vibrant multi-color hero gradients (electric green, bright yellow, deep purple, hot pink)

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Pure Black** | `#000000` | All text, solid buttons, borders — the sole "color" of the interface |
| **Pure White** | `#ffffff` | All backgrounds, white buttons, text on dark surfaces |
| **Glass Dark** | `rgba(0, 0, 0, 0.08)` | Subtle dark overlay for secondary circular buttons |
| **Glass Light** | `rgba(255, 255, 255, 0.16)` | Frosted glass overlay for buttons on dark/colored surfaces |

### Gradient System (Hero Only)
| Gradient | Colors |
|----------|--------|
| Hero Gradient | Electric green, bright yellow, deep purple, hot pink — multi-stop vibrant gradient |

*Note: All vibrant colors appear exclusively in product screenshots, hero gradients, and embedded content.*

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
7 · 11 · 12 · 16 · 18 · 20 · 24 · 26 · 64 · 86
```

### Variable Weight Reference
| Weight | Use |
|--------|-----|
| 320 | Light body text, ethereal reading |
| 330-340 | Standard body text, slightly lighter than "regular" |
| 450 | Emphasized body, sub-headings |
| 480 | Strong emphasis, feature titles |
| 540 | Emphasized sub-headings |
| 700 | Bold card headings only |

### Typography Details
| Role | Size | Weight | Line Height | Letter Spacing |
|------|------|--------|-------------|----------------|
| Display Hero | 86px | 400 | 1.00 | -1.72px |
| Section Heading | 64px | 400 | 1.10 | -0.96px |
| Sub-heading | 26px | 540 | 1.35 | -0.26px |
| Sub-heading Light | 26px | 340 | 1.35 | -0.26px |
| Feature Title | 24px | 700 | 1.45 | normal |
| Body Large | 20px | 330-450 | 1.30-1.40 | -0.1px |
| Body | 16px | 330-400 | 1.40-1.45 | -0.14px |
| Mono Label | 18px | 400 | 1.30 (tight) | 0.54px (uppercase) |

### Principles
- **Light as the base**: Most body uses 320-340 (lighter than typical 400 "regular")
- **Negative tracking by default**: Even body text at -0.1px to -0.26px
- **Mono for structure**: JetBrains Mono in uppercase with positive letter-spacing for labels

## 4. Component Stylings

### Buttons

**Black Solid (Pill)**
```css
background: #000000;
color: #ffffff;
border-radius: 50px;
font: 400 16px Inter;
border: none;
cursor: pointer;
```
Use for: Icon buttons, circular (50% radius), maximum emphasis

**White Pill**
```css
background: #ffffff;
color: #000000;
padding: 8px 18px 10px;
border-radius: 50px;
font: 400 16px Inter;
border: none;
```
Use for: Primary CTA on dark/colored surfaces

**Glass Dark**
```css
background: rgba(0, 0, 0, 0.08);
color: #000000;
border-radius: 50%;
font: 400 16px Inter;
border: none;
```
Use for: Secondary action on light surfaces, circular

**Glass Light**
```css
background: rgba(255, 255, 255, 0.16);
color: #ffffff;
border-radius: 50%;
font: 400 16px Inter;
border: none;
```
Use for: Secondary action on dark/colored surfaces

### Cards & Containers
```css
background: #ffffff;
border-radius: 8px;
```
No visible border or shadow on monochrome sections. Depth comes from background contrast.

### Focus States
```css
outline: dashed 2px #000000;
```
The dashed focus outline is the signature accessibility pattern — echoes Figma's editor selection handles.

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Max-width | 1920px |
| Border radius scale | 2px · 6px · 8px · 50px · 50% |
| Section spacing | 80px desktop, 48px mobile |

## 6. Depth & Elevation

| Level | Treatment |
|-------|-----------|
| **Flat** | No shadow — white cards on white sections |
| **Surface** | White card on gradient/dark section background |
| **Elevated** | Subtle shadow for floating cards, hover states |

**Shadow Philosophy:** Figma uses shadows sparingly. The primary depth mechanisms are **background contrast** (white content on colorful/dark sections) and the inherent dimensionality of product screenshots.

## 7. Do's and Don'ts

### ✅ Do
- Keep the interface strictly black-and-white — color comes from product content only
- Use pill (50px) and circular (50%) geometry for all interactive elements
- Apply dashed 2px focus outlines — the signature accessibility pattern
- Use negative letter-spacing throughout (-0.1px to -1.72px)
- Keep body text weight between 320-450 — the light-weight aesthetic is core

### ❌ Don't
- Add interface colors — the monochrome palette is absolute
- Use standard font weights (400, 500, 600, 700 only) — use variable stops (320, 330, 340, 450, 480, 540)
- Use sharp corners on buttons — pill and circular geometry only
- Use solid focus outlines — dashed is the signature
- Increase body font weight above 450