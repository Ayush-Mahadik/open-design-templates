# Pharmeasy Healthcare Design System

> Category: Healthcare & Pharma
> Trust, clarity, and calm confidence. The visual language of 1mg, Pharmeasy, and PharmEasy — healthcare platforms where a wrong click costs more than a bad purchase. Clean, factual, accessible. Blue as the trust signal, green as the health signal.

## 1. Visual Theme & Atmosphere

> Clinical clarity meets consumer warmth. The system must communicate "this pharmacy is legitimate" before a user reads a single word. White backgrounds, structured grids, medicine-safe color coding. Nothing playful — every element earns trust through precision.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FFFFFF` | Page backgrounds |
| **Foreground** | `#1A1A2E` | Primary text |
| **Healthcare Blue** | `#1083CB` | Primary CTAs, brand moments (trust signal) |
| **Healthcare Blue Light** | `#E8F4FA` | Tint backgrounds, tags |
| **Healthcare Blue Dark** | `#0B6A9E` | Hover states |
| **Health Green** | `#1ABC9C` | Success, available, prescription verified |
| **Warning Orange** | `#F39C12` | Expiring soon, low stock |
| **Danger Red** | `#E74C3C` | Out of stock, prescription required |
| **Muted** | `#7F8C8D` | Secondary text |
| **Border** | `#E5E5E5` | Dividers |
| **Surface** | `#F8FAFB` | Alternating sections |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Inter', 'Noto Sans', -apple-system, system-ui, sans-serif;
```

**Weights:** headings 600, body 400-500
**Line height body:** minimum 1.6 (accessibility)

**Type Scale (px):**
```
12 · 13 · 14 · 16 · 18 · 20 · 24 · 32 · 40
```

## 4. Component Stylings

### Buttons

**Primary (Healthcare Blue)**
```css
background: #1083CB;
color: #FFFFFF;
padding: 12px 24px;
border-radius: 8px;
font: 600 16px Inter, sans-serif;
border: none;
```

**Add to Cart (Green)**
```css
background: #1ABC9C;
color: #FFFFFF;
padding: 12px 24px;
border-radius: 8px;
font: 600 16px Inter, sans-serif;
border: none;
```

### Medicine Cards
```css
background: #FFFFFF;
border: 1px solid #E5E5E5;
border-radius: 10px;
padding: 16px;
```
```css
:hover { border-color: #1083CB; box-shadow: 0 2px 8px rgba(16, 131, 203, 0.1); }
```

### Status Badges
```css
/* In stock */
background: #E8F4FA;
color: #1083CB;
padding: 4px 10px;
border-radius: 20px;
font: 500 12px Inter, sans-serif;

/* Out of stock */
background: #FDEAEA;
color: #E74C3C;
```

### Prescription Badge
```css
background: #F39C12;
color: #FFFFFF;
padding: 4px 10px;
border-radius: 4px;
font: 700 11px Inter, sans-serif;
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Card grid | 4 columns desktop (medicine cards), 2 tablet, 1 mobile |
| Card border-radius | 10px |
| Section spacing | 48px desktop, 32px mobile |
| Max-width | 1200px |

## 6. Do's and Don'ts

### ✅ Do
- Show availability status with both color AND text label
- Keep prescription-required items visually distinct
- Use healthcare blue (`#1083CB`) as the sole primary CTA color
- Show MRP and discount clearly separated

### ❌ Don't
- Use gradients on medicine cards
- Apply playful imagery or illustrations to clinical content
- Show "out of stock" items with a prominent CTA
- Use red for anything other than out-of-stock/prescription-required