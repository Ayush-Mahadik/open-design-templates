# Stripe Design System

> Category: Infrastructure & Cloud
> Gold standard of fintech design — technically precise yet luxurious. Signature purple (`#533afd`) anchors the entire system. Headlines use weight 300 (extra-light) — so confident it doesn't need to shout. Blue-tinted multi-layer shadows create atmospheric depth.

## 1. Visual Theme & Atmosphere

Stripe's website manages to feel simultaneously technical and luxurious, precise and warm. The page opens on a clean white canvas with deep navy headings and a signature purple that functions as both brand anchor and interactive accent. This isn't cold enterprise purple — it's a rich, saturated violet that reads as confident and premium.

The defining element is weight 300 as the signature headline weight — an extraordinarily light weight that creates an ethereal, almost whispered authority. This is the opposite of "bold hero headline" convention; Stripe's headlines feel like they don't need to shout. The blue-tinted shadow system (`rgba(50,50,93,0.25)`) ties elevation directly to the brand palette, making even depth feel on-brand.

**Key Characteristics:**
- Weight 300 as the signature headline weight — light, confident, anti-convention
- Deep navy (`#061b31`) headings instead of black — warm, premium, financial-grade
- Purple (`#533afd`) as the primary interactive/CTA color
- Blue-tinted multi-layer shadows using `rgba(50,50,93,0.25)`
- Conservative border-radius (4px-8px) — nothing pill-shaped
- Ruby and magenta accents for decorative gradients only

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Stripe Purple** | `#533afd` | Primary brand, CTAs, links, interactive highlights |
| **Purple Hover** | `#4434d4` | Hover state for purple elements |
| **Deep Navy** | `#061b31` | Primary headings, strong labels |
| **Label** | `#273951` | Form labels, secondary headings |
| **Body** | `#64748b` | Secondary text, descriptions |
| **Pure White** | `#ffffff` | Page background, button text |
| **Brand Dark** | `#1c1e54` | Dark sections, footer, immersive brand moments |
| **Border Default** | `#e5edf5` | Standard borders, dividers |
| **Border Purple** | `#b9b9f9` | Active/selected state borders |
| **Success Green** | `#15be53` | Status badges, success indicators |
| **Ruby** | `#ea2261` | Decorative accents, warm highlights |
| **Magenta** | `#f96bee` | Decorative gradients only |

### Surface & Borders
| Role | Hex |
|------|-----|
| Border Soft Purple | `#d6d9fc` |
| Border Magenta | `#ffd7ef` |
| Success BG | `rgba(21,190,83,0.2)` |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Source Sans 3', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
font-family: 'Source Code Pro', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
```
```html
<link href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;500;600&family=Source+Code+Pro:wght@400;500;700&display=swap" rel="stylesheet">
```

**Type Scale (px):**
```
8 · 10 · 12 · 13 · 14 · 16 · 18 · 22 · 26 · 32 · 48 · 56
```

**Display Hero (56px):** Source Sans 3 weight 300, line-height 1.03, letter-spacing -1.4px
**Display Large (48px):** Source Sans 3 weight 300, line-height 1.15, letter-spacing -0.96px
**Section Heading (32px):** Source Sans 3 weight 300, line-height 1.10, letter-spacing -0.64px
**Sub-heading Large (26px):** Source Sans 3 weight 300, line-height 1.12, letter-spacing -0.26px
**Body Large (18px):** Source Sans 3 weight 300, line-height 1.40
**Body (16px):** Source Sans 3 weight 300-400, line-height 1.40
**Button (16px):** Source Sans 3 weight 400, line-height 1.00
**Code Body (12px):** Source Code Pro weight 500, line-height 2.00

### Two-Weight Simplicity
Primarily 300 (body/headings) and 400 (UI/buttons). No bold in primary font — Source Code Pro uses 500/700 for code contrast.

## 4. Component Stylings

### Buttons

**Primary Purple**
```css
background: #533afd;
color: #ffffff;
padding: 8px 16px;
border-radius: 4px;
font: 400 16px 'Source Sans 3';
border: none;
```
```css
:hover { background: #4434d4; }
```

**Ghost / Outlined**
```css
background: transparent;
color: #533afd;
padding: 8px 16px;
border-radius: 4px;
border: 1px solid #b9b9f9;
font: 400 16px 'Source Sans 3';
```
```css
:hover { background: rgba(83,58,253,0.05); }
```

### Cards
```css
background: #ffffff;
border: 1px solid #e5edf5;
border-radius: 6px;
box-shadow: rgba(50,50,93,0.25) 0px 30px 45px -30px, rgba(0,0,0,0.1) 0px 18px 36px -18px;
```

**Dark Brand Card**
```css
background: #1c1e54;
border: 1px solid rgba(255,255,255,0.1);
border-radius: 6px;
```

### Badges

**Neutral Pill**
```css
background: #ffffff;
color: #000000;
padding: 0px 6px;
border-radius: 4px;
border: 1px solid #f6f9fc;
font: 400 11px 'Source Sans 3';
```

**Success Badge**
```css
background: rgba(21,190,83,0.2);
color: #108c3d;
padding: 1px 6px;
border-radius: 4px;
border: 1px solid rgba(21,190,83,0.4);
font: 300 10px 'Source Sans 3';
```

### Inputs
```css
border: 1px solid #e5edf5;
border-radius: 4px;
padding: 8px 12px;
font: 400 16px 'Source Sans 3';
color: #061b31;
```
```css
:focus { border-color: #533afd; outline: none; }
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Grid | 12-column |
| Max-width | 1080px |
| Border radius scale | 1px · 4px · 5px · 6px · 8px |
| Section spacing | 64px desktop, 40px mobile |

### Spacing Scale
Base unit: 8px. Dense at small end: 1, 2, 4, 6, 8, 10, 11, 12, 14, 16, 18, 20.

### Section Rhythm
White sections alternate with dark brand sections (`#1c1e54`), creating a light/dark cadence that prevents monotony.

## 6. Depth & Elevation

| Level | Shadow |
|-------|--------|
| **Flat** | None |
| **Ambient** | `rgba(23,23,23,0.06) 0px 3px 6px` |
| **Standard** | `rgba(23,23,23,0.08) 0px 15px 35px` |
| **Elevated** | `rgba(50,50,93,0.25) 0px 30px 45px -30px, rgba(0,0,0,0.1) 0px 18px 36px -18px` |
| **Deep** | `rgba(3,3,39,0.25) 0px 14px 21px -14px, rgba(0,0,0,0.1) 0px 8px 17px -8px` |
| **Focus** | `2px solid #533afd` outline |

**Shadow Philosophy:** Blue-tinted shadow (`rgba(50,50,93,0.25)`) paired with neutral black (`rgba(0,0,0,0.1)`) creates parallax depth — branded shadow sits farther, neutral shadow closer.

## 7. Do's and Don'ts

### ✅ Do
- Use weight 300 for all headlines and body text — lightness is the signature
- Apply blue-tinted shadows (`rgba(50,50,93,0.25)`) for all elevated elements
- Use `#061b31` (deep navy) for headings instead of `#000000`
- Keep border-radius between 4px-8px — conservative rounding is intentional
- Layer shadows: blue-tinted far + neutral close for depth parallax
- Use `#533afd` purple as the primary interactive/CTA color

### ❌ Don't
- Use weight 600-700 for headlines — weight 300 is the brand voice
- Use large border-radius (12px+, pill shapes) — Stripe is conservative
- Use neutral gray shadows — always tint with blue
- Use pure black (`#000000`) for headings — always `#061b31`
- Use warm accent colors (orange, yellow) for interactive elements
- Use the magenta/ruby accents for buttons or links — decorative only