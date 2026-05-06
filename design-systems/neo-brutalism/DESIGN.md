# Neo-Brutalism Design System

> Category: Bold & Graphic
> Raw, unpolished, intentionally bold. Thick black borders, flat bright colors, chunky typography. The opposite of minimal — neo-brutalism celebrates the visible structure of design. For brands that want to stand out through boldness, not polish.

## 1. Visual Theme & Atmosphere

> Nothing is smoothed over. Borders are thick (3-4px black), colors are saturated, shadows are hard offsets (not blurred). The UI elements feel like physical objects — cards that look like they could be picked up.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FFFDF5` | Warm cream canvas |
| **Foreground** | `#0A0A0A` | Primary text |
| **Yellow** | `#FFE500` | Primary accent |
| **Pink** | `#FF5C8A` | Secondary accent |
| **Blue** | `#3B82F6` | Tertiary accent |
| **Green** | `#22C55E` | Success accent |
| **Black** | `#0A0A0A` | Borders, shadows |
| **White** | `#FFFFFF` | Card surfaces |

### Hard Shadow (signature element):
```css
box-shadow: 4px 4px 0px #0A0A0A;
```
Hover: `box-shadow: 6px 6px 0px #0A0A0A; transform: translate(-2px, -2px);`

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Space Grotesk', 'Archivo Black', -apple-system, sans-serif;
/* Headings: Archivo Black or Space Grotesk 700 */
/* Body: Space Grotesk 400-500 */
```

**Google Fonts:**
```html
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
```

## 4. Component Stylings

### Card (signature brutalist)
```css
background: #FFFFFF;
border: 3px solid #0A0A0A;
border-radius: 0;
padding: 24px;
box-shadow: 4px 4px 0px #0A0A0A;
```
```css
:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0px #0A0A0A; }
```

### Button
```css
background: #FFE500;
color: #0A0A0A;
border: 3px solid #0A0A0A;
border-radius: 0;
padding: 12px 24px;
font: 700 16px Space Grotesk, sans-serif;
box-shadow: 4px 4px 0px #0A0A0A;
```

## 5. Do's and Don'ts

### ✅ Do
- Use 3-4px solid black borders on everything
- Apply hard offset shadows (no blur)
- Use saturated flat colors as backgrounds
- Use Archivo Black for headlines

### ❌ Don't
- Use any border-radius (0px only)
- Use blurred drop shadows
- Apply gradients
- Smooth anything — brutalism celebrates raw structure