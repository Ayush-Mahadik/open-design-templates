# Minimal Luxury Design System

> Category: Luxury & Lifestyle
> Quiet confidence. Inspired by Aesop, Muji, and Bang & Olufsen. Neutral tones, generous negative space, typography that whispers instead of shouts. For products and brands where restraint IS the premium signal.

## 1. Visual Theme & Atmosphere

> Nothing is decorative. Every pixel that remains is essential. The system communicates that this product doesn't need to shout — it knows its audience will recognize quality. Warm off-whites, one dark tone, one accent (usually a muted gold or sage).

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#F7F5F2` | Warm off-white canvas |
| **Surface** | `#FFFFFF` | Cards |
| **Foreground** | `#1A1A18` | Primary text (warm black) |
| **Accent** | `#B8A88A` | Muted gold — used only on hover or featured |
| **Muted** | `#9A9590` | Secondary text |
| **Border** | `#E8E4DF` | Dividers (warm) |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Cormorant Garamond', 'Georgia', serif;
/* Display/headings: Cormorant Garamond, weight 300-500 */
/* Body/UI: 'Inter', sans-serif */
```

**Google Fonts:**
```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
```

**Display:** Cormorant Garamond, 300-400 weight, tracking -0.01em
**Body:** Inter, 300-400 weight

## 4. Component Stylings

### Product Card
```css
background: transparent;
border: none;
padding: 0;
```
No border, no shadow — the product image IS the card

### Price Tag
```css
font: 400 14px Inter, sans-serif;
color: #9A9590;
letter-spacing: 0.05em;
```

### CTA (Ghost)
```css
background: transparent;
color: #1A1A18;
border: 1px solid #1A1A18;
padding: 12px 24px;
font: 400 13px Inter, sans-serif;
letter-spacing: 0.1em;
text-transform: uppercase;
```
```css
:hover { background: #1A1A18; color: #F7F5F2; }
```

## 5. Do's and Don'ts

### ✅ Do
- Use Cormorant Garamond as the signature typeface
- Apply generous whitespace (80px+ between sections)
- Use warm off-white backgrounds, never pure white
- Keep all corners sharp (no border-radius)

### ❌ Don't
- Use more than one accent color
- Use drop shadows
- Use bold type weights — restraint is the signal
- Apply gradients anywhere