# Indian Startup Design System

> Category: Indian Market
> Modern Indian startup brand: bold, confident, and deeply rooted in the Indian design sensibility — structured grids, generous whitespace, and a palette that echoes the energy of a 100M+ user product.

## 1. Visual Theme & Atmosphere

> Confident and kinetic. The aesthetic of Zomato's early branding meets Linear's structural discipline. Bold sans-serif type anchors every screen. Indigo commands trust; amber adds warmth. This is a system built for scale — it works equally well at 320px and 1440px.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#F8F7FF` | Page backgrounds (slightly violet-tinted white) |
| **Foreground** | `#1A1A2E` | Primary text (near-black with blue undertone) |
| **Accent Primary** | `#4F46E5` | Primary CTAs, links, brand moments (indigo-600) |
| **Accent Secondary** | `#F59E0B` | Highlights, badges, secondary CTAs (amber-500) |
| **Muted** | `#6B7280` | Secondary text, labels |
| **Border** | `#E5E7EB` | Dividers, outlines |
| **Surface** | `#FFFFFF` | Cards, modals, overlays |
| **Success** | `#10B981` | Success states (emerald) |
| **Warning** | `#F59E0B` | Warning states |
| **Danger** | `#EF4444` | Error/danger states |
| **Dark Surface** | `#1A1A2E` | Dark section backgrounds |
| **Dark Text** | `#F8F7FF` | Text on dark surfaces |

### Accent Gradient
```css
/* Hero / showcase moments only */
background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
```

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Inter', 'Noto Sans', -apple-system, system-ui, sans-serif;
/* Headings: weight 700-800 */
/* Body: weight 400-500 */
```

**Google Fonts import (when available):**
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
```

**Type Scale (px):**
```
12 · 14 · 16 · 18 · 20 · 24 · 32 · 40 · 48 · 64
```

**Line Heights:**
- Headings: `1.15`
- Body: `1.6`

**Letter Spacing:**
- Display sizes (≥40px): `-0.03em`
- Headings (24-32px): `-0.02em`
- Body: `normal`

## 4. Component Stylings

### Buttons

**Primary**
```css
background: #4F46E5;
color: #FFFFFF;
padding: 12px 24px;
border-radius: 8px;
font: 600 16px Inter, sans-serif;
border: none;
cursor: pointer;
transition: background 0.2s ease;
```
```css
:hover { background: #4338CA; }
:active { background: #3730A3; }
:disabled { background: #A5B4FC; color: #E0E7FF; }
```

**Secondary / Ghost**
```css
background: transparent;
color: #4F46E5;
border: 1.5px solid #4F46E5;
padding: 11px 23px;
border-radius: 8px;
font: 600 16px Inter, sans-serif;
```

**Amber CTA**
```css
background: #F59E0B;
color: #1A1A2E;
padding: 12px 24px;
border-radius: 8px;
font: 700 16px Inter, sans-serif;
border: none;
```

### Cards
```css
background: #FFFFFF;
border: 1px solid #E5E7EB;
border-radius: 12px;
padding: 24px;
box-shadow: 0 1px 3px rgba(79, 70, 229, 0.06);
```

### Inputs
```css
border: 1.5px solid #E5E7EB;
border-radius: 8px;
padding: 10px 14px;
font: 400 16px Inter, sans-serif;
background: #FFFFFF;
```
```css
:focus { border-color: #4F46E5; outline: none; box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15); }
```

### Badges / Tags
```css
background: #EEF2FF;
color: #4F46E5;
padding: 4px 10px;
border-radius: 20px;
font: 500 12px Inter, sans-serif;
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Grid | 12-column |
| Max-width | 1200px |
| Gutters | 24px |
| Border-radius scale | 4px · 8px · 12px · 16px · 24px |
| Section spacing | 64px desktop, 40px mobile |

## 6. Depth & Elevation

| Level | Shadow |
|-------|--------|
| **Card default** | `0 1px 3px rgba(79,70,229,0.06)` |
| **Card hover** | `0 4px 16px rgba(79,70,229,0.12)` |
| **Modal** | `0 20px 60px rgba(26,26,46,0.18)` |

## 7. Do's and Don'ts

### ✅ Do
- Use Noto Sans as body font (supports Devanagari scripts if needed)
- Apply indigo as the singular brand anchor
- Use amber exclusively for highlights and call-to-action variety
- Add subtle violet tint to white backgrounds for warmth

### ❌ Don't
- Use more than two font weights on a single screen
- Apply the gradient to anything other than hero or showcase sections
- Use pure black (`#000`) on any surface
- Use drop shadows without a slight blue/purple tint