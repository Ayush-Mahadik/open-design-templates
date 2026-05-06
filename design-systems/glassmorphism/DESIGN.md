# Glassmorphism Design System

> Category: Modern UI
> Frosted glass effect: translucent panels, blur backdrop, gradient underlays. Built for modern SaaS apps and dashboards that want to feel premium and airy. Think macOS Big Sur meets modern web.

## 1. Visual Theme & Atmosphere

> Translucent panels floating over gradient backgrounds. The interface feels like it's made of frosted glass — light passes through, colors blur, depth is created through opacity layers. Modern, premium, slightly futuristic.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background Gradient Start** | `#667EEA` | Gradient origin (purple-blue) |
| **Background Gradient End** | `#764BA2` | Gradient terminus (purple) |
| **Glass Surface** | `rgba(255, 255, 255, 0.15)` | Card background |
| **Glass Border** | `rgba(255, 255, 255, 0.3)` | Card border |
| **Glass Shadow** | `0 8px 32px rgba(0, 0, 0, 0.1)` | Card shadow |
| **Foreground** | `#FFFFFF` | Primary text |
| **Muted** | `rgba(255, 255, 255, 0.7)` | Secondary text |

### Glass Effect (signature):
```css
background: rgba(255, 255, 255, 0.15);
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.3);
border-radius: 16px;
```

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Inter', -apple-system, system-ui, sans-serif;
```

**Headings:** weight 600-700
**Body:** weight 400-500

## 4. Component Stylings

### Glass Card
```css
background: rgba(255, 255, 255, 0.15);
backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.3);
border-radius: 16px;
padding: 24px;
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
```

### Glass Button
```css
background: rgba(255, 255, 255, 0.25);
backdrop-filter: blur(10px);
border: 1px solid rgba(255, 255, 255, 0.4);
border-radius: 12px;
padding: 10px 20px;
font: 500 14px Inter, sans-serif;
color: #FFFFFF;
```
```css
:hover { background: rgba(255, 255, 255, 0.35); }
```

## 5. Do's and Don'ts

### ✅ Do
- Apply `backdrop-filter: blur()` to all glass cards
- Use gradient backgrounds behind glass elements
- Keep text white on glass surfaces
- Use consistent blur radius (20px for cards, 10px for buttons)

### ❌ Don't
- Use glass on white backgrounds (it won't show)
- Apply shadows with color — use neutral dark shadows
- Use more than 3 blur levels in one UI
- Use solid cards — glass requires the gradient underlay