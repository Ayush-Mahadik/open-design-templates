# Retro Wave Design System

> Category: Creative & Art
> 80s synthwave — neon on dark, grid lines, sunset gradients. Think Hotline Miami, Stranger Things title cards, or a vaporwave album cover. Built for creative projects, gaming interfaces, and experimental brands that want to feel nostalgic-futuristic.

## 1. Visual Theme & Atmosphere

> The neon glow of a 1980s arcade at midnight. Deep purple-black backgrounds, hot pink and cyan neon accents, perspective grid lines, and sunset gradient horizons. The aesthetic is simultaneously retro and futuristic — a remembered future that never existed.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#0D0221` | Deep purple-black |
| **Grid** | `#1A0A3E` | Perspective grid lines |
| **Neon Pink** | `#FF2A6D` | Primary neon accent |
| **Neon Cyan** | `#05D9E8` | Secondary neon accent |
| **Neon Purple** | `#D300C5` | Tertiary neon |
| **Sunset Orange** | `#FF6B35` | Warm accent |
| **Sunset Yellow** | `#F9C80E` | Highlight |
| **Sunset Gradient** | `linear-gradient(180deg, #FF2A6D 0%, #F9C80E 100%)` | Horizon |
| **Text** | `#FFFFFF` | Primary text |

### Neon Glow (signature):
```css
text-shadow: 0 0 10px #FF2A6D, 0 0 20px #FF2A6D, 0 0 40px #FF2A6D;
```

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Orbitron', 'Rajdhani', -apple-system, sans-serif;
/* Display/headings: Orbitron, weight 700-900 */
/* Body: Rajdhani, weight 400-600 */
```

**Google Fonts:**
```html
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Rajdhani:wght@400;500;600&display=swap" rel="stylesheet">
```

## 4. Component Stylings

### Neon Text (display headline)
```css
font: 900 56px Orbitron, sans-serif;
color: #05D9E8;
text-shadow: 0 0 10px #05D9E8, 0 0 20px #05D9E8, 0 0 60px #05D9E8;
```

### Grid Background
```css
background-color: #0D0221;
background-image:
  linear-gradient(rgba(5, 217, 232, 0.1) 1px, transparent 1px),
  linear-gradient(90deg, rgba(5, 217, 232, 0.1) 1px, transparent 1px),
  linear-gradient(rgba(211, 0, 197, 0.05) 1px, transparent 1px);
background-size: 60px 60px, 60px 60px, 30px 30px;
```

### Glow Card
```css
background: rgba(5, 217, 232, 0.05);
border: 1px solid #05D9E8;
border-radius: 0;
box-shadow: 0 0 20px rgba(5, 217, 232, 0.2), inset 0 0 20px rgba(5, 217, 232, 0.05);
```

## 5. Do's and Don'ts

### ✅ Do
- Use neon glow text-shadow on all display headlines
- Apply the perspective grid background
- Use Orbitron for display type, Rajdhani for body
- Show the sunset gradient on hero sections

### ❌ Don't
- Use soft shadows — only neon glow effects
- Apply rounded corners — sharp edges match the aesthetic
- Mix in pastel colors — saturated neons only
- Use gradients on text (use neon glow instead)