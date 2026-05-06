# Aura Glow Design System

> Category: Modern UI
> Ethereal, luminous, soft. Glowing borders, ambient light effects, floating panels. Built for landing pages and marketing sites that want to feel magical — like the UI itself emits light. Think premium AI product launches and futuristic SaaS.

## 1. Visual Theme & Atmosphere

> Light appears to come from within the UI elements themselves. Soft glow halos, luminous gradient borders, panels that float with ambient shadow. The aesthetic is futuristic but warm — magic made tangible.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#030712` | Deep space dark |
| **Surface** | `rgba(255, 255, 255, 0.03)` | Floating panel base |
| **Glow Primary** | `#818CF8` | Indigo glow (primary) |
| **Glow Secondary** | `#34D399` | Emerald glow (secondary) |
| **Glow Accent** | `#F472B6` | Pink glow (accent) |
| **Glow Gradient** | `linear-gradient(135deg, #818CF8, #34D399, #F472B6)` | Rainbow glow |
| **Foreground** | `#F1F5F9` | Primary text |
| **Muted** | `#64748B` | Secondary text |

### Glow Border (signature):
```css
border: 1px solid rgba(129, 140, 248, 0.3);
box-shadow: 0 0 30px rgba(129, 140, 248, 0.15), 0 0 60px rgba(129, 140, 248, 0.05);
```

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif;
```

**Display:** weight 700-800, tracking -0.02em
**Body:** weight 400-500

## 4. Component Stylings

### Glow Card
```css
background: rgba(255, 255, 255, 0.03);
backdrop-filter: blur(20px);
border: 1px solid rgba(129, 140, 248, 0.3);
border-radius: 16px;
padding: 28px;
box-shadow: 0 0 30px rgba(129, 140, 248, 0.15), 0 0 60px rgba(129, 140, 248, 0.05);
```

### Glow Button
```css
background: linear-gradient(135deg, rgba(129, 140, 248, 0.2), rgba(52, 211, 153, 0.2));
border: 1px solid rgba(129, 140, 248, 0.5);
border-radius: 50px;
padding: 12px 28px;
font: 600 14px Plus Jakarta Sans, sans-serif;
color: #F1F5F9;
box-shadow: 0 0 20px rgba(129, 140, 248, 0.3);
```

### Gradient Text
```css
background: linear-gradient(135deg, #818CF8 0%, #34D399 50%, #F472B6 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

## 5. Do's and Don'ts

### ✅ Do
- Use `box-shadow` glows on all featured cards
- Apply `backdrop-filter: blur()` for the frosted glass effect
- Show gradient text on display headlines
- Use the deep dark background (`#030712`)

### ❌ Don't
- Use solid backgrounds on cards — use translucent (`rgba`)
- Apply glows to more than 2 elements per screen
- Use harsh shadows — only soft ambient glows
- Show solid colored buttons — use translucent + glow border