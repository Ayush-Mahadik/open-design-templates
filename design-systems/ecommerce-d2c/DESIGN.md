# E-Commerce D2C Brand Design System

> Category: E-Commerce
> The modern Indian D2C playbook: bold typography, lifestyle photography, warm neutrals. Think Mamaearth, Sugar, and Nykaa. Built for beauty, fashion, and lifestyle brands that sell directly to consumers who discover on Instagram and buy on the website.

## 1. Visual Theme & Atmosphere

> Warm, aspirational, Instagram-forward. The brand IS the aesthetic. Clean layouts where the product photography does the heavy lifting. Warm off-white backgrounds, serif display type for brand moments, generous whitespace, and one bold accent color that feels "crafted" not corporate.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FDFBF7` | Warm off-white canvas |
| **Surface** | `#FFFFFF` | Cards, product tiles |
| **Foreground** | `#1A1A1A` | Primary text |
| **Accent** | `#C4A96A` | Gold accent — luxury, premium moments |
| **Accent Warm** | `#D97B4A` | CTA highlight, sale |
| **Muted** | `#8A7F75` | Secondary text |
| **Border** | `#EAE5DC` | Dividers |
| **Success** | `#4CAF50` | In stock, order confirmed |
| **Danger** | `#E53935` | Out of stock, urgent |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Playfair Display', 'Georgia', serif;
/* Display/headings: Playfair Display */
/* Body: 'Inter', -apple-system, sans-serif */
```

**Display:** Playfair Display, 600-700
**Body:** Inter, 400-500

**Google Fonts:**
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

## 4. Component Stylings

### Buttons

**Primary (Gold-bordered)**
```css
background: transparent;
color: #1A1A1A;
border: 1.5px solid #C4A96A;
padding: 12px 24px;
border-radius: 0;
font: 500 14px Inter, sans-serif;
letter-spacing: 0.05em;
text-transform: uppercase;
```
```css
:hover { background: #C4A96A; color: #FFFFFF; }
```

**Add to Cart (Warm CTA)**
```css
background: #D97B4A;
color: #FFFFFF;
padding: 14px 28px;
border-radius: 4px;
font: 600 14px Inter, sans-serif;
border: none;
```

### Product Card
```css
background: #FFFFFF;
border-radius: 0;
padding: 0;
```
Product cards have NO border-radius (sharp edges = premium)
Image takes full width, info below

### Price
```css
font: 600 18px Inter, sans-serif;
```
Original: `color: #8A7F75; text-decoration: line-through; font-weight: 400; font-size: 14px;`

## 5. Do's and Don'ts

### ✅ Do
- Use Playfair Display serif for brand names and hero headlines
- Apply sharp corners (0 border-radius) on product cards — premium = sharp
- Use warm off-white (`#FDFBF7`) background
- Let product photography take 60%+ of the visual space

### ❌ Don't
- Use rounded corners on product cards or images
- Apply gradients as backgrounds (keep warm and clean)
- Show star ratings in yellow — use `#C4A96A` (gold) instead
- Use more than one accent color per product card