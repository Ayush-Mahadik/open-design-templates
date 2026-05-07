# Framer Design System

> Category: Design & Productivity
> Cinematic dark void canvas (`#000000`) with pure white text. GT Walsheim display font with aggressively tight letter-spacing (-5.5px at 110px). Framer Blue (`#0099ff`) as the sole accent — cold, electric, precise. Pill-shaped buttons (40px+ radius). The website IS the proof of concept.

## 1. Visual Theme & Atmosphere

Framer's website is a cinematic, tool-obsessed dark canvas that radiates the confidence of a design tool built by designers who worship craft. The entire experience is drenched in pure black — not warm charcoal or cozy dark gray, but an absolute void (`#000000`) that makes every element feel like it floats in deep space.

The typography is the signature move: GT Walsheim with aggressively tight letter-spacing (as extreme as -5.5px on 110px display text) creates headlines that feel compressed, kinetic, almost spring-loaded — like words under pressure that might expand at any moment. Framer Blue (`#0099ff`) is deployed sparingly but decisively — as link color, border accents, and subtle ring shadows — creating a cold, electric throughline against the warm-less black.

**Key Characteristics:**
- Pure black (`#000000`) void canvas — absolute dark, not warm or gray-tinted
- GT Walsheim display font with extreme negative letter-spacing (-5.5px at 110px)
- Framer Blue (`#0099ff`) as the sole accent color — cold, electric, precise
- Pill-shaped buttons (40px-100px radius) — no sharp corners on interactive elements
- Product screenshots as hero art — the tool IS the marketing
- Frosted glass button variants using `rgba(255, 255, 255, 0.1)` on dark surfaces

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Void Black** | `#000000` | Page background, primary canvas |
| **Pure White** | `#ffffff` | Heading text, high-emphasis body, button text |
| **Framer Blue** | `#0099ff` | Links, interactive borders, focus rings, accent highlights |
| **Blue Glow** | `rgba(0, 153, 255, 0.15)` | Focus ring shadow, subtle blue halo |
| **Muted Silver** | `#a6a6a6` | Body text, descriptions, secondary information |
| **Near Black** | `#090909` | Elevated dark surface, shadow ring color |
| **Frosted White** | `rgba(255, 255, 255, 0.1)` | Translucent button backgrounds, glass-effect surfaces |
| **Subtle White** | `rgba(255, 255, 255, 0.5)` | Slightly more opaque frosted for hover states |
| **Ghost White** | `rgba(255, 255, 255, 0.6)` | Tertiary text, placeholders on dark surfaces |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
font-family: 'Azeret Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
```
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Azeret+Mono:wght@400;500&display=swap" rel="stylesheet">
```

**Type Scale (px):**
```
7 · 10 · 12 · 13 · 14 · 15 · 18 · 20 · 22 · 24 · 32 · 62 · 85 · 110
```

**Display Hero (110px):** GT Walsheim weight 500, line-height 0.85, letter-spacing -5.5px
**Section Display (85px):** GT Walsheim weight 500, line-height 0.95, letter-spacing -4.25px
**Section Heading (62px):** GT Walsheim weight 500, line-height 1.00, letter-spacing -3.1px
**Feature Heading (32px):** GT Walsheim weight 500, line-height 1.13, letter-spacing -1px
**Card Title (24px):** Inter weight 400, line-height 1.30, letter-spacing -0.01px
**Feature Title (22px):** Inter weight 700, line-height 1.20, letter-spacing -0.8px
**Body Large (18px):** Inter weight 400, line-height 1.30, letter-spacing -0.01px
**Body (15px):** Inter weight 400, line-height 1.30, letter-spacing -0.01px
**Nav/UI (15px):** Inter weight 400, line-height 1.00, letter-spacing -0.15px

### Principles
- **Compression as personality**: GT Walsheim's extreme negative letter-spacing (-5.5px at 110px) is the defining gesture
- **Weight restraint on display**: All GT Walsheim usage is weight 500 (medium) only
- **Ultra-tight line heights**: Display text at 0.85 line-height — intentional density

## 4. Component Stylings

### Buttons

**Solid White Pill (Primary CTA)**
```css
background: #ffffff;
color: #000000;
padding: 10px 15px;
border-radius: 100px;
font: 500 15px Inter;
border: none;
cursor: pointer;
```
Use for: Primary CTA on dark backgrounds

**Frosted Pill**
```css
background: rgba(255, 255, 255, 0.1);
color: #000000;
padding: 10px 15px;
border-radius: 40px;
font: 500 15px Inter;
border: none;
cursor: pointer;
backdrop-filter: blur(8px);
```
Use for: Secondary CTA on dark backgrounds, glass effect

**Ghost Button**
```css
background: transparent;
color: #ffffff;
padding: 10px 15px;
border-radius: 100px;
font: 500 15px Inter;
border: 1px solid rgba(255, 255, 255, 0.2);
cursor: pointer;
```

### Cards & Containers

**Dark Surface Card**
```css
background: #090909;
border-radius: 12px;
box-shadow: rgba(0, 153, 255, 0.15) 0px 0px 0px 1px;
```

**Elevated Card**
```css
background: #090909;
border-radius: 12px;
box-shadow: rgba(255, 255, 255, 0.1) 0px 0.5px 0px 0.5px, rgba(0, 0, 0, 0.25) 0px 10px 30px;
```

### Navigation
```css
background: #000000;
position: sticky;
top: 0;
z-index: 100;
```
- Nav links: Inter 15px weight 400, white text
- CTA button: White pill or frosted pill, right-aligned

### Focus States
```css
box-shadow: rgba(0, 153, 255, 0.15) 0px 0px 0px 1px;
outline: 1px solid #0099ff;
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Grid | 12-column |
| Max-width | 1200px |
| Border radius scale | 1px · 5px · 8px · 10px · 15px · 40px · 100px |
| Section spacing | 80px-120px desktop, 60px mobile |

## 6. Depth & Elevation

| Level | Shadow |
|-------|--------|
| **Flat (Level 0)** | No shadow, pure black surface |
| **Ring (Level 1)** | `rgba(0, 153, 255, 0.15) 0px 0px 0px 1px` |
| **Contained (Level 2)** | `rgb(9, 9, 9) 0px 0px 0px 2px` |
| **Floating (Level 3)** | `rgba(255, 255, 255, 0.1) 0px 0.5px 0px 0.5px, rgba(0, 0, 0, 0.25) 0px 10px 30px` |

**Shadow Philosophy:** Blue-tinted ring shadows at very low opacity (0.15) for containment — a signature that subtly brands every bordered element. White edge highlights (0.5px) simulate light hitting the top surface.

## 7. Do's and Don'ts

### ✅ Do
- Use pure black (`#000000`) as the primary background — not dark gray
- Apply extreme negative letter-spacing on display text (-3px to -5.5px)
- Keep all buttons pill-shaped (40px+ radius) — never squared corners
- Use Framer Blue (`#0099ff`) exclusively for interactive accents
- Deploy `rgba(255, 255, 255, 0.1)` for frosted glass surfaces on dark backgrounds
- Maintain GT Walsheim at weight 500 only — medium weight IS the brand
- Let product screenshots be the visual centerpiece

### ❌ Don't
- Use warm dark backgrounds (no `#1a1a1a` or brownish blacks)
- Apply bold (700+) weight to GT Walsheim display text
- Introduce additional accent colors beyond Framer Blue
- Add decorative imagery or illustrations — the product IS the illustration
- Use positive letter-spacing on headlines — always compressed, negative tracking
- Create heavy drop shadows — depth through subtle rings and minimal ambients
- Place light backgrounds behind content sections — the void is sacred