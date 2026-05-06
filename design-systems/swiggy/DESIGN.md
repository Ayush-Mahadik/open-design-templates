# Swiggy Food Delivery Design System

> Category: Food & Delivery
> Warm, appetizing, fast. The orange of hunger, the trust of a 30-minute promise. Rounded, approachable, slightly playful — the aesthetic of a Sunday evening binge order.

## 1. Visual Theme & Atmosphere

> Swiggy orange as the emotional anchor. Warm whites, clean hierarchy, and food photography as the centerpiece. The system feels fast and reliable — a 30-minute delivery promise translated into design. Rounded corners everywhere signal friendliness and approachability.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FFFFFF` | Page backgrounds |
| **Foreground** | `#1C1C1C` | Primary text |
| **Brand Orange** | `#FC8019` | Primary CTA, brand moments (Swiggy signature) |
| **Brand Orange Light** | `#FFF0E6` | Tinted backgrounds, badges |
| **Brand Orange Dark** | `#E86A10` | Hover state |
| **Muted** | `#686B78` | Secondary text, restaurant meta |
| **Border** | `#E9E9E9` | Dividers, card borders |
| **Surface** | `#F8F8F8` | Alternating backgrounds |
| **Surface Card** | `#FFFFFF` | Restaurant cards |
| **Success** | `#1A9A32` | Delivery confirmed, in-stock |
| **Rating Star** | `#F39D01` | Star ratings |
| **Dark Footer** | `#1C1C1C` | Dark footer sections |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Proxima Nova', 'Noto Sans', -apple-system, system-ui, sans-serif;
```

**Headings:** weight 600-700, tracking -0.01em
**Body:** weight 400-500

**Type Scale (px):**
```
12 · 13 · 14 · 16 · 18 · 22 · 28 · 36 · 48
```

## 4. Component Stylings

### Buttons

**Primary (Orange CTA)**
```css
background: #FC8019;
color: #FFFFFF;
padding: 14px 28px;
border-radius: 12px;
font: 600 16px Proxima Nova, sans-serif;
border: none;
box-shadow: 0 4px 12px rgba(252, 128, 25, 0.3);
```

**Ghost / Secondary**
```css
background: transparent;
color: #FC8019;
border: 1.5px solid #FC8019;
padding: 13px 27px;
border-radius: 12px;
font: 600 16px Proxima Nova, sans-serif;
```

### Restaurant Cards
```css
background: #FFFFFF;
border-radius: 16px;
overflow: hidden;
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
```
Image aspect ratio: 16:9, object-fit cover

### Discount Badges
```css
background: #FC8019;
color: #FFFFFF;
padding: 4px 8px;
border-radius: 6px;
font: 700 11px Proxima Nova, sans-serif;
```

### Rating Badge
```css
background: #1A9A32;
color: #FFFFFF;
padding: 3px 8px;
border-radius: 4px;
font: 700 12px Proxima Nova, sans-serif;
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Card grid | 2 columns desktop (restaurant cards), 1 mobile |
| Card border-radius | 16px |
| Button border-radius | 12px |
| Section spacing | 56px desktop, 32px mobile |
| Max-width | 1200px |

## 6. Do's and Don'ts

### ✅ Do
- Feature food photography prominently — it IS the UI
- Keep CTAs in orange (`#FC8019`) — it's the action color
- Use warm neutrals (`#F8F8F8`) for alternate backgrounds
- Show delivery time as a prominent meta element

### ❌ Don't
- Use gradients as backgrounds (clean white wins for food)
- Show greyed-out "out of stock" items prominently
- Use the orange for anything other than primary CTAs
- Compress food images — they need breathing room