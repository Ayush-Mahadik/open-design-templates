# Zomato Food Delivery Design System

> Category: Food & Delivery
> The deep tomato red of Zomato, warm and appetizing. Structured cards, clear hierarchy, food photography as hero. Built for restaurant discovery and food delivery interfaces.

## 1. Visual Theme & Atmosphere

> Zomato red (`#E52E33`) anchors every brand moment. The system feels warm and trustworthy — a platform for every cuisine from a ₹60 chai to a ₹5,000 tasting menu. Clean white canvas, generous food imagery, clear CTAs that close the loop from "browsing" to "ordering."

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FFFFFF` | Page backgrounds |
| **Foreground** | `#1C1C1C` | Primary text |
| **Zomato Red** | `#E52E33` | Primary CTAs, brand moments |
| **Zomato Red Light** | `#FCE8E8` | Tinted surfaces, badge backgrounds |
| **Zomato Red Dark** | `#C7252B` | Hover states |
| **Muted** | `#636769` | Secondary text, restaurant meta |
| **Border** | `#E8E8E8` | Dividers |
| **Surface** | `#F7F7F7` | Alternating sections |
| **Gold/Pro** | `#FFD700` | Pro badge, elite status |
| **Dark Footer** | `#1C1C1C` | Footer background |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Poppins', 'Noto Sans', -apple-system, system-ui, sans-serif;
```

**Headings:** weight 600-700
**Body:** weight 400-500

**Type Scale (px):**
```
12 · 13 · 14 · 16 · 18 · 22 · 28 · 36 · 48
```

## 4. Component Stylings

### Buttons

**Primary (Red)**
```css
background: #E52E33;
color: #FFFFFF;
padding: 14px 28px;
border-radius: 10px;
font: 600 16px Poppins, sans-serif;
border: none;
box-shadow: 0 4px 12px rgba(229, 46, 51, 0.25);
```

**Pro Button (Gold)**
```css
background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
color: #1C1C1C;
padding: 12px 24px;
border-radius: 10px;
font: 700 16px Poppins, sans-serif;
border: none;
```

### Restaurant Cards
```css
background: #FFFFFF;
border-radius: 16px;
overflow: hidden;
box-shadow: 0 2px 10px rgba(0, 0, 0, 0.07);
```
```css
:hover { box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12); }
```

### Offer Badges
```css
background: #E52E33;
color: #FFFFFF;
padding: 5px 10px;
border-radius: 6px;
font: 600 11px Poppins, sans-serif;
```

### Rating Badge
```css
background: #1C1C1C;
color: #FFFFFF;
padding: 4px 8px;
border-radius: 4px;
font: 700 12px Poppins, sans-serif;
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Card grid | 2 columns desktop (restaurant), 1 mobile |
| Card border-radius | 16px |
| Section spacing | 56px desktop, 32px mobile |
| Max-width | 1200px |

## 6. Do's and Don'ts

### ✅ Do
- Show delivery time + distance as primary meta on restaurant cards
- Use the red CTA for "Order" actions; use a secondary outlined for "View Menu"
- Show discount offers prominently as a coloured badge on the card image

### ❌ Don't
- Use the red for anything other than primary order/brand actions
- Add decorative elements that compete with food imagery
- Show more than 3 restaurant cards per row