# Indian EdTech Design System

> Category: EdTech
> Inspired by BYJU'S, Unacademy, and the vibrant, energetic world of Indian online learning. Bright, confident, and built to engage a price-sensitive audience that needs to believe the product works.

## 1. Visual Theme & Atmosphere

> Energetic but structured. The excitement of a classroom brought online. Bold colors signal ambition and achievement. Illustrations and icons are central — not decorative, but instructional. The system must feel like it belongs in a ₹499/month subscription product that competes with ₹2L coaching.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FFFFFF` | Page backgrounds |
| **Foreground** | `#1A1A2E` | Primary text |
| **Accent Primary** | `#E23744` | BYJU'S red — primary CTAs, hero moments |
| **Accent Secondary** | `#F4A261` | Warm orange — highlights, secondary CTAs |
| **Accent Tertiary** | `#2A9D8F` | Teal — success, progress, positive states |
| **Accent Quaternary** | `#457B9D` | Slate blue — informational |
| **Muted** | `#6B7280` | Secondary text |
| **Border** | `#E5E7EB` | Dividers |
| **Surface** | `#FFF8F0` | Warm-tinted cards (learning card bg) |
| **Dark Hero** | `#1A1A2E` | Dark sections, hero backgrounds |
| **Study Green** | `#2A9D8F` | Progress bars, completion states |

### Accent Gradients (hero sections only)
```css
/* Primary hero gradient */
background: linear-gradient(135deg, #E23744 0%, #F4A261 100%);

/* Subject category badges */
background: linear-gradient(135deg, #457B9D 0%, #2A9D8F 100%);
```

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Poppins', 'Noto Sans', -apple-system, system-ui, sans-serif;
/* Headings: weight 600-700 */
/* Body: weight 400-500 */
```

**Google Fonts:**
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Noto+Sans:wght@400;500;600&display=swap" rel="stylesheet">
```

**Type Scale (px):**
```
11 · 13 · 14 · 16 · 18 · 20 · 24 · 32 · 40 · 56 · 72
```

**Hero display:** 56-72px, weight 800, tracking -0.03em

## 4. Component Stylings

### Buttons

**Primary (Red — strong CTA)**
```css
background: #E23744;
color: #FFFFFF;
padding: 14px 28px;
border-radius: 12px;
font: 700 16px Poppins, sans-serif;
border: none;
box-shadow: 0 4px 14px rgba(226, 55, 68, 0.35);
```

**Secondary (Outlined)**
```css
background: transparent;
color: #E23744;
border: 2px solid #E23744;
padding: 13px 27px;
border-radius: 12px;
font: 600 16px Poppins, sans-serif;
```

**Progress CTA (Teal)**
```css
background: #2A9D8F;
color: #FFFFFF;
padding: 10px 20px;
border-radius: 8px;
font: 600 14px Poppins, sans-serif;
```

### Cards (Course Cards)
```css
background: #FFF8F0;
border: 1px solid #F4D9C6;
border-radius: 16px;
padding: 20px;
transition: box-shadow 0.2s ease, transform 0.2s ease;
```
```css
:hover { box-shadow: 0 8px 24px rgba(226, 55, 68, 0.12); transform: translateY(-2px); }
```

### Badges / Tags
```css
background: #FEF2F2;
color: #E23744;
padding: 4px 12px;
border-radius: 20px;
font: 600 12px Poppins, sans-serif;
```

```css
/* Subject tags */
background: linear-gradient(135deg, #457B9D 0%, #2A9D8F 100%);
color: #FFFFFF;
```

### Progress Bars
```css
background: #E5E7EB;
border-radius: 100px;
height: 8px;
```
```css
.fill { background: #2A9D8F; border-radius: 100px; height: 8px; }
/* Animated fill on load */
transition: width 1s ease-out;
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Grid | 12-column |
| Max-width | 1280px |
| Gutters | 24px |
| Section spacing | 72px desktop, 48px mobile |
| Card border-radius | 16px |
| Button border-radius | 12px |

**Card grid:** 4 columns desktop (course cards), 2 tablet, 1 mobile

## 6. Depth & Elevation

| Level | Shadow |
|-------|--------|
| **Default card** | `0 1px 4px rgba(0,0,0,0.06)` |
| **Hover card** | `0 8px 24px rgba(226,55,68,0.12); translateY(-2px)` |
| **CTA button** | `0 4px 14px rgba(226,55,68,0.35)` |

## 7. Do's and Don'ts

### ✅ Do
- Use BYJU'S red (`#E23744`) sparingly but confidently for primary CTAs
- Show progress and completion as core visual motifs
- Use warm-tinted surfaces (`#FFF8F0`) for course cards
- Apply teal (`#2A9D8F`) for anything that signals progress/success

### ❌ Don't
- Use more than 3 accent colors on a single screen
- Use the red gradient on anything other than hero sections
- Apply cartoonish clipart — use structured icons and illustrations instead
- Bury the primary CTA below the fold on course cards