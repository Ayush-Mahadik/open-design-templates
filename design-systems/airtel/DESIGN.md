# Airtel Telecom Design System

> Category: Telecom
> Corporate confidence with a touch of warmth. Airtel red anchors every brand moment. White space and bold typography tell the story of India's largest telecom — 100s of millions of users trust this name.

## 1. Visual Theme & Atmosphere

> Bold and authoritative. Airtel red (`#D6252B`) as the singular brand anchor. White backgrounds for clarity and scale. This system works for a network status page as well as a marketing campaign — from an ARPU of ₹200 to ₹2000 plans.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FFFFFF` | Page backgrounds |
| **Foreground** | `#1A1A1A` | Primary text |
| **Brand Red** | `#D6252B` | Primary CTAs, brand moments (Airtel) |
| **Brand Red Light** | `#FCE8E8` | Tinted backgrounds |
| **Brand Red Dark** | `#B01D22` | Hover state |
| **Muted** | `#6B7280` | Secondary text |
| **Border** | `#E5E7EB` | Dividers |
| **Surface** | `#F5F5F5` | Alternating sections |
| **Network Green** | `#22C55E` | Network status, connectivity indicator |
| **Dark Hero** | `#1A1A1A` | Dark footer/header |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Arial', 'Noto Sans', -apple-system, system-ui, sans-serif;
```

**Headings:** weight 700, tracking -0.02em
**Body:** weight 400-500

**Type Scale (px):**
```
12 · 14 · 16 · 18 · 20 · 24 · 32 · 40 · 48
```

## 4. Component Stylings

### Buttons

**Primary (Red)**
```css
background: #D6252B;
color: #FFFFFF;
padding: 12px 24px;
border-radius: 8px;
font: 700 16px Arial, sans-serif;
border: none;
```

**Secondary**
```css
background: transparent;
color: #D6252B;
border: 2px solid #D6252B;
padding: 11px 23px;
border-radius: 8px;
font: 700 16px Arial, sans-serif;
```

### Cards
```css
background: #FFFFFF;
border: 1px solid #E5E7EB;
border-radius: 12px;
padding: 24px;
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
```

### Plan Cards
```css
background: #FCE8E8;
border: 1.5px solid #D6252B;
border-radius: 12px;
padding: 20px;
```

## 5. Do's and Don'ts

### ✅ Do
- Use Airtel red as the sole accent color
- Apply white backgrounds for clarity at scale
- Show network status indicators in green (`#22C55E`)

### ❌ Don't
- Mix in orange or amber — the palette is red + white only
- Use drop shadows on cards (flat is better for telecom)
- Use more than 2 type sizes in a plan comparison table