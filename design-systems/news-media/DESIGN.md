# News Media Publication Design System

> Category: Media & Publishing
> The editorial authority of a digital publication. Inspired by The Wire, The Hindu, and Rest of World. Serif headlines for credibility, clean sans body for readability, structured column grids for scannability. Built for long-form journalism and news platforms.

## 1. Visual Theme & Atmosphere

> Credibility through restraint. The design says "we verified this before publishing" — no animations, no pop-ups, no dark patterns. Just clean information hierarchy that respects the reader's time and intelligence. Every layout decision signals: we are a publication, not a content farm.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FAFAFA` | Page background |
| **Surface** | `#FFFFFF` | Article cards, content areas |
| **Foreground** | `#1A1A1A` | Primary text |
| **Accent** | `#C41E3A` | Editorial red — breaking news, featured |
| **Muted** | `#6B6B6B` | Bylines, timestamps, categories |
| **Border** | `#DCDCDC` | Dividers |
| **Subtle** | `#F0F0F0` | Alternating sections |
| **Dark** | `#1A1A1A` | Dark header/footer |

**Dark Header Mode:**
```css
background: #1A1A1A;
color: #FFFFFF;
```

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Merriweather', 'Georgia', serif;
/* Headlines: Merriweather serif */
/* Body/UI: 'Inter', -apple-system, sans-serif */
```

**Google Fonts:**
```html
<link href="https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,400;0,700;0,900;1,400&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

**Article Headline:** Merriweather, 700, line-height 1.25, tracking -0.01em
**Body Text:** Inter, 400, line-height 1.75, max-width 70ch
**UI Labels:** Inter, 500-600

**Type Scale:**
```
11 · 12 · 14 · 16 · 18 · 20 · 24 · 32 · 40 · 56
```

## 4. Component Stylings

### Article Card
```css
background: #FFFFFF;
border-bottom: 1px solid #DCDCDC;
padding: 20px 0;
```
No border-radius — publications use sharp edges.

### Featured Article Hero
```css
border-bottom: 3px solid #C41E3A;
padding-bottom: 20px;
margin-bottom: 24px;
```

### Breaking News Badge
```css
background: #C41E3A;
color: #FFFFFF;
padding: 2px 8px;
font: 700 11px Inter, sans-serif;
text-transform: uppercase;
letter-spacing: 0.08em;
```

### Category Label
```css
color: #C41E3A;
font: 600 11px Inter, sans-serif;
text-transform: uppercase;
letter-spacing: 0.06em;
```

### Byline / Metadata
```css
color: #6B6B6B;
font: 400 13px Inter, sans-serif;
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Article body max-width | 70ch |
| Article grid | Single column (editorial, not card-based) |
| Homepage grid | 3 columns (featured + secondary stories) |
| Section spacing | 48px desktop, 32px mobile |
| Border-radius | 0 (all elements — publications use sharp edges) |

## 6. Do's and Don'ts

### ✅ Do
- Use Merriweather serif for all article headlines (credibility signal)
- Apply Inter for UI chrome (nav, bylines, metadata)
- Keep article body max-width at 70ch for optimal reading
- Use the editorial red (`#C41E3A`) ONLY for breaking/featured

### ❌ Don't
- Use animations or parallax on article pages
- Add card border-radius (sharp = publication aesthetic)
- Show more than 3 type sizes on an article page
- Use gradients anywhere — clean white is the canvas