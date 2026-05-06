# MakeMyTrip Travel Design System

> Category: Travel & Tourism
> The excitement of travel, organized. MakeMyTrip orange + deep teal, clean card layouts, hero imagery of destinations. Built for flight/hotel booking interfaces where every second of confusion costs a booking.

## 1. Visual Theme & Atmosphere

> Confident and functional. The orange of MakeMyTrip (`#F1580D`) is paired with a deep teal (`#004B8D`) for contrast. This system is built for high-stakes transaction pages — flight selection, hotel booking, holiday packages — where trust and speed are equally important.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FFFFFF` | Page backgrounds |
| **Foreground** | `#1A1A1A` | Primary text |
| **MakeMyTrip Orange** | `#F1580D` | Primary CTAs, brand moments |
| **MakeMyTrip Orange Light** | `#FEF0E7` | Tinted backgrounds |
| **Deep Teal** | `#004B8D` | Secondary brand, contrast headers |
| **Muted** | `#6B7280` | Secondary text |
| **Border** | `#E5E7EB` | Dividers |
| **Surface** | `#F8F9FA` | Alternating sections |
| **Success Green** | `#16A34A` | Booking confirmed |
| **Warning** | `#F59E0B` | Price change, hurry indicator |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Inter', 'Noto Sans', -apple-system, system-ui, sans-serif;
```

**Headings:** weight 600-700
**Body:** weight 400-500

**Type Scale (px):**
```
12 · 13 · 14 · 16 · 18 · 22 · 28 · 36 · 48
```

## 4. Component Stylings

### Buttons

**Primary (Orange)**
```css
background: #F1580D;
color: #FFFFFF;
padding: 14px 28px;
border-radius: 8px;
font: 600 16px Inter, sans-serif;
border: none;
```

**Secondary (Teal Outlined)**
```css
background: transparent;
color: #004B8D;
border: 2px solid #004B8D;
padding: 13px 27px;
border-radius: 8px;
font: 600 16px Inter, sans-serif;
```

### Flight Cards
```css
background: #FFFFFF;
border: 1px solid #E5E7EB;
border-radius: 12px;
padding: 20px;
```
```css
:hover { border-color: #F1580D; box-shadow: 0 4px 16px rgba(241, 88, 13, 0.12); }
```

### Price Tag
```css
background: #004B8D;
color: #FFFFFF;
padding: 4px 10px;
border-radius: 6px;
font: 700 14px Inter, sans-serif;
```

### Urgency Badge
```css
background: #FEF0E7;
color: #F1580D;
padding: 4px 10px;
border-radius: 20px;
font: 600 12px Inter, sans-serif;
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Grid | 2 columns (flight/hotel comparison), 1 mobile |
| Max-width | 1100px |
| Section spacing | 48px desktop, 32px mobile |

## 6. Do's and Don'ts

### ✅ Do
- Show price prominently — it's the primary decision factor
- Use urgency indicators ("Only 2 seats left") sparingly but honestly
- Apply the deep teal for secondary actions and headers

### ❌ Don't
- Show multiple booking flows on one page — keep one primary CTA
- Use gradients as card backgrounds
- Hide the total price — always show it prominently