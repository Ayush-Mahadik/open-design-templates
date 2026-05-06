# Agency Pro Design System

> Category: Creative Agency
> High-end creative agency portfolio. Think Pentagram, Huge, or Instrument. Bold typography, oversized type treatments, strong visual hierarchy. The portfolio of a ₹50L+ design studio that charges for quality.

## 1. Visual Theme & Atmosphere

> Maximum impact through restraint. One typeface family, massive scale, black and white with one accent. The work speaks for itself — the design system is invisible chrome that makes everything feel intentional.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FFFFFF` | Page canvas |
| **Foreground** | `#0A0A0A` | Primary text |
| **Accent** | `#FF3C00` | Single accent — used sparingly on hover/active only |
| **Muted** | `#8A8A8A` | Secondary text |
| **Border** | `#E5E5E5` | Dividers |
| **Surface** | `#F5F5F5` | Alternating sections |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Space Grotesk', 'Inter', -apple-system, system-ui, sans-serif;
/* Display: 700-800, tracking -0.04em at 80px+ */
/* Body: 400, line-height 1.5 */
```

**Google Fonts:**
```html
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
```

**Type Scale (px):**
```
12 · 14 · 16 · 18 · 24 · 32 · 48 · 64 · 80 · 120
```

**Display (80px+):** weight 700, tracking -0.04em

## 4. Component Stylings

### Navigation
```css
font: 500 13px Space Grotesk, sans-serif;
text-transform: uppercase;
letter-spacing: 0.1em;
```

### Project Card
```css
border-bottom: 2px solid #0A0A0A;
padding: 32px 0;
```
Hover: border-bottom changes to accent color (`#FF3C00`)

### Display Headline
```css
font: 800 [size]px Space Grotesk, sans-serif;
tracking: -0.04em;
line-height: 0.95;
```

## 5. Do's and Don'ts

### ✅ Do
- Use 120px display type for impact headlines
- Apply one accent color at a time — never more than one
- Let project work fill entire viewport width
- Use uppercase navigation with wide letter-spacing

### ❌ Don't
- Use gradients
- Add more than one typeface
- Use rounded corners (sharp = premium)
- Apply drop shadows