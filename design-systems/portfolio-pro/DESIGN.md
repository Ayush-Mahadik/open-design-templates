# Portfolio Pro Design System

> Category: Personal
> A professional portfolio system with serif authority and modern structure. Dark mode first. The typography hierarchy does all the heavy lifting — no gimmicks, just a beautifully typeset page that says "I take craft seriously."

## 1. Visual Theme & Atmosphere

> Minimal, typographic, confident. Like a beautifully printed business card that also happens to be interactive. The system deliberately limits itself: one typeface family, one accent color, one shadow level. Restraint IS the design.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#0A0A0A` | Page backgrounds (near-black) |
| **Foreground** | `#FAFAFA` | Primary text on dark |
| **Accent** | `#6366F1` | Links, highlights (indigo-500) |
| **Accent Hover** | `#818CF8` | Hover states (indigo-400) |
| **Muted** | `#A1A1AA` | Secondary text, labels (zinc-400) |
| **Border** | `#27272A` | Dividers, card borders (zinc-800) |
| **Surface** | `#18181B` | Card backgrounds (zinc-900) |
| **Surface Hover** | `#27272A` | Card hover (zinc-800) |
| **Light BG** | `#FAFAFA` | Light section background |
| **Light FG** | `#18181B` | Text on light section |
| **Success** | `#22C55E` | Success states |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Newsreader', 'Georgia', 'Noto Serif', serif;
/* Headings: Newsreader serif */
/* Mono: ui-monospace, 'JetBrains Mono' */
```

**Google Fonts:**
```html
<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&display=swap" rel="stylesheet">
```

**Heading:** Newsreader, 600-700, tracking -0.02em
**Body:** Newsreader, 400, line-height 1.7

**Type Scale (px):**
```
13 · 14 · 16 · 18 · 24 · 32 · 40 · 56 · 72
```

## 4. Component Stylings

### Buttons

**Primary (Ghost indigo)**
```css
background: transparent;
color: #818CF8;
border: 1px solid #6366F1;
padding: 10px 20px;
border-radius: 6px;
font: 500 14px Newsreader, serif;
```
```css
:hover { background: rgba(99, 102, 241, 0.1); color: #A5B4FC; }
```

**Solid Dark**
```css
background: #6366F1;
color: #FFFFFF;
padding: 10px 20px;
border-radius: 6px;
font: 500 14px Newsreader, serif;
border: none;
```

### Cards (Project Cards)
```css
background: #18181B;
border: 1px solid #27272A;
border-radius: 12px;
padding: 24px;
```
```css
:hover { background: #27272A; border-color: #3F3F46; }
```

### Navigation
```css
font: 500 14px Newsreader, serif;
color: #A1A1AA;
border-bottom: 1px solid transparent;
```
```css
:hover, .active { color: #FAFAFA; border-bottom-color: #6366F1; }
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Max-width | 900px (centered, generous margins) |
| Grid | Single column (portfolio content is linear) |
| Section spacing | 80px desktop, 48px mobile |

**Prose max-width:** 65ch (optimal reading line length)

## 6. Do's and Don'ts

### ✅ Do
- Use Newsreader serif as the only typeface — the contrast between display and body weights IS the design
- Keep dark mode as the default
- Use generous vertical whitespace (80px between sections)
- Center the entire layout at max 900px

### ❌ Don't
- Add illustrations or decorative imagery — let typography speak
- Use more than one typeface family
- Apply any drop shadow — depth comes from subtle background elevation
- Use more than 2 colors in any UI element