# boAt Lifestyle Design System

> Category: D2C Consumer Electronics
> The audacious energy of an Indian D2C brand that became a ₹10,000 Cr empire. Bold typography, gradient accents, youthful confidence. boAt's aesthetic is unapologetically "cool" — designed for 18-35 year olds who want products that look as good as they sound.

## 1. Visual Theme & Atmosphere

> High-energy, aspirational, slightly loud. The black + teal/cyan gradient signature of boAt is the emotional anchor. The system is built for an e-commerce brand that sells lifestyle electronics — headphones, speakers, wearables — where the product imagery and the lifestyle association do the selling.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#0D0D0D` | Page backgrounds (near-black) |
| **Foreground** | `#FFFFFF` | Primary text on dark |
| **boAt Teal** | `#00D1C6` | Primary brand accent (signature boAt teal) |
| **boAt Gradient** | linear-gradient(135deg, #00D1C6, #0083FF) | CTA buttons, brand moments |
| **Muted** | `#A0A0A0` | Secondary text |
| **Border** | `#2A2A2A` | Dividers on dark |
| **Surface** | `#1A1A1A` | Card backgrounds |
| **Surface Light** | `#2A2A2A` | Elevated surfaces |
| **Accent Red** | `#FF3B30` | Sale, urgency, notifications |
| **Accent Gold** | `#FFB800` | Premium, warranty highlights |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Poppins', 'Inter', -apple-system, system-ui, sans-serif;
```

**Headings:** weight 700-800, tracking -0.02em
**Body:** weight 400-500

**Type Scale (px):**
```
12 · 14 · 16 · 18 · 20 · 24 · 32 · 40 · 56
```

## 4. Component Stylings

### Buttons

**Primary (Gradient Teal)**
```css
background: linear-gradient(135deg, #00D1C6 0%, #0083FF 100%);
color: #FFFFFF;
padding: 14px 28px;
border-radius: 50px;
font: 700 16px Poppins, sans-serif;
border: none;
box-shadow: 0 4px 20px rgba(0, 209, 198, 0.4);
```

**Dark Surface (Ghost)**
```css
background: #1A1A1A;
color: #00D1C6;
border: 1.5px solid #00D1C6;
padding: 13px 27px;
border-radius: 50px;
font: 600 16px Poppins, sans-serif;
```

### Product Cards
```css
background: #1A1A1A;
border: 1px solid #2A2A2A;
border-radius: 16px;
padding: 20px;
```
```css
:hover { border-color: #00D1C6; background: #2A2A2A; }
```

### Sale Badge
```css
background: #FF3B30;
color: #FFFFFF;
padding: 4px 8px;
border-radius: 4px;
font: 700 11px Poppins, sans-serif;
```

### Price Display
```css
font: 700 24px Poppins, sans-serif;
color: #00D1C6;
```
Original price: `color: #A0A0A0; text-decoration: line-through; font-weight: 400;`

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Grid | 4 columns (product grid), 2 tablet, 1 mobile |
| Border-radius | 16px cards, 50px buttons (pill shape) |
| Section spacing | 64px desktop, 40px mobile |
| Max-width | 1280px |

## 6. Do's and Don'ts

### ✅ Do
- Use the teal-to-blue gradient on primary CTAs only
- Keep product cards on dark surfaces (`#1A1A1A`)
- Show the "original price strikethrough + sale price" pattern prominently
- Apply pill-shaped (50px radius) buttons as the signature element

### ❌ Don't
- Use more than 2 accent colors in a single product card
- Show products on white backgrounds — dark surfaces only
- Use gradients on anything other than primary CTAs
- Apply drop shadows without a teal/blue tint