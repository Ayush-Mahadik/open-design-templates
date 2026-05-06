# Isometric Tech Design System

> Category: Tech & Product
> Clean isometric illustrations, soft shadows, pastel-on-white. Inspired by the aesthetic of Notion, Linear's illustrations, and product design mockups. Built for tech products that want to communicate approachability and precision simultaneously.

## 1. Visual Theme & Atmosphere

> Clean, geometric, precise. Isometric grids, consistent 30° angles, soft pastel fills. The system feels crafted — like every element was placed with intention on a perfect grid. For developer tools, SaaS products, and tech startups.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#F8FAFB` | Page background |
| **Surface** | `#FFFFFF` | Card surfaces |
| **Foreground** | `#1E293B` | Primary text (slate-800) |
| **Accent Blue** | `#3B82F6` | Primary accent |
| **Accent Purple** | `#8B5CF6` | Secondary accent |
| **Accent Teal** | `#14B8A6` | Tertiary accent |
| **Accent Pink** | `#EC4899` | Highlight accent |
| **Muted** | `#64748B` | Secondary text |
| **Border** | `#E2E8F0` | Dividers |

### Isometric fills (signature pastel palette):
```css
--iso-blue: #BFDBFE;    /* blue-300 */
--iso-purple: #DDD6FE;  /* violet-200 */
--iso-teal: #99F6E4;    /* teal-200 */
--iso-pink: #FBCFE8;    /* pink-200 */
--iso-yellow: #FEF08A;  /* yellow-200 */
```

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif;
```

**Google Fonts:**
```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

**Headings:** Plus Jakarta Sans, weight 600-800
**Body:** Plus Jakarta Sans, weight 400-500

## 4. Component Stylings

### Card
```css
background: #FFFFFF;
border: 1px solid #E2E8F0;
border-radius: 12px;
padding: 20px;
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
```
```css
:hover { box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); }
```

### Isometric Container (illustration area)
```css
background: linear-gradient(135deg, #F8FAFB 0%, #F1F5F9 100%);
border-radius: 16px;
padding: 32px;
display: flex;
justify-content: center;
align-items: center;
```

### Badge
```css
background: #EFF6FF;
color: #3B82F6;
padding: 4px 10px;
border-radius: 20px;
font: 600 11px Plus Jakarta Sans, sans-serif;
```

## 5. Do's and Don'ts

### ✅ Do
- Use Plus Jakarta Sans as the signature typeface
- Apply soft pastel fills to isometric illustration areas
- Keep all cards with subtle box-shadows
- Use the pastel palette for UI accent colors

### ❌ Don't
- Use harsh drop shadows
- Apply gradients to card surfaces
- Use more than 4 accent colors per screen
- Use emoji in UI — SVG icons only