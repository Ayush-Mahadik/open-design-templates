# TikTok Style Design System

> Category: Social Media
> High-energy, vertical-first, algorithm-optimized. Bold contrasts, massive typography, trending sounds visualised. Built for short-form video platforms, creator dashboards, and social commerce.

## 1. Visual Theme & Atmosphere

> Loud, fast, scroll-stopping. The TikTok aesthetic is engineered to capture attention in 0.5 seconds. Oversized bold type, neon accents on black, motion-forward visual cues. Every element signals "this content is for you."

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#000000` | Pure black canvas |
| **Surface** | `#121212` | Elevated surfaces |
| **Foreground** | `#FFFFFF` | Primary text |
| **TikTok Pink** | `#FE2C55` | Primary accent (TikTok signature) |
| **TikTok Cyan** | `#25F4EE` | Secondary accent |
| **TikTok Gradient** | `linear-gradient(135deg, #FE2C55 0%, #25F4EE 100%)` | Gradient text/borders |
| **Muted** | `#8A8A8A` | Secondary text |
| **Success** | `#22C55E` | Viral, gains |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Inter', -apple-system, system-ui, sans-serif;
/* Display: Inter 800, tracking -0.03em */
/* Body: Inter 400-600 */
```

**Type Scale (px):**
```
12 · 14 · 16 · 18 · 24 · 32 · 48 · 64 · 80
```

## 4. Component Stylings

### Gradient Text (signature)
```css
background: linear-gradient(135deg, #FE2C55 0%, #25F4EE 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
font: 800 56px Inter, sans-serif;
```

### Viral Metric Card
```css
background: #121212;
border-radius: 12px;
padding: 20px;
```
Shows: metric name (muted, 12px) + value (white, 32px, bold) + change indicator (green/red arrow)

### Follow Button
```css
background: linear-gradient(135deg, #FE2C55, #25F4EE);
color: #FFFFFF;
border: none;
border-radius: 4px;
padding: 8px 20px;
font: 700 14px Inter, sans-serif;
```

### Creator Avatar Ring
```css
border: 2px solid;
border-image: linear-gradient(135deg, #FE2C55, #25F4EE) 1;
border-radius: 50%;
```

## 5. Do's and Don'ts

### ✅ Do
- Use the pink-to-cyan gradient on key brand moments
- Keep backgrounds pure black
- Apply oversized bold type for impact
- Use green/red for metric trend indicators

### ❌ Don't
- Use rounded corners > 12px
- Apply shadows (flat black surfaces)
- Show muted or greyed-out viral content
- Use more than 2 colors in any single element