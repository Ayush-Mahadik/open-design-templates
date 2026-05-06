# LinkedIn Professional Design System

> Category: Professional Networking
> The corporate authority of LinkedIn. Royal blue brand anchor, clean white canvas, structured card layouts. Built for professional profiles, job postings, and B2B SaaS tools that need to signal legitimacy.

## 1. Visual Theme & Atmosphere

> Serious, professional, trustworthy. No playfulness — every element communicates "this is where business gets done." The LinkedIn blue (`#0077B5`) is the singular brand anchor. Structured grids, clear hierarchy, and a preference for information density over aesthetic minimalism.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#F3F2EF` | Page background (warm off-white) |
| **Surface** | `#FFFFFF` | Cards, panels |
| **Foreground** | `#191919` | Primary text |
| **LinkedIn Blue** | `#0077B5` | Primary CTAs, links, brand moments |
| **LinkedIn Blue Dark** | `#005F92` | Hover states |
| **Muted** | `#666666` | Secondary text, timestamps |
| **Border** | `#E0E0E0` | Dividers, card borders |
| **Success** | `#057642` | Connected, open to work |
| **Accent Gold** | `#BF9843` | Premium features, Top Voices |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Inter', -apple-system, system-ui, sans-serif;
```

**Headings:** weight 600-700
**Body:** weight 400-500

**Type Scale (px):**
```
12 · 13 · 14 · 16 · 18 · 20 · 24 · 32 · 40
```

## 4. Component Stylings

### Buttons

**Primary (Blue)**
```css
background: #0077B5;
color: #FFFFFF;
padding: 8px 20px;
border-radius: 24px;
font: 600 14px Inter, sans-serif;
border: none;
```

**Secondary (Outlined)**
```css
background: transparent;
color: #0077B5;
border: 1.5px solid #0077B5;
padding: 7px 19px;
border-radius: 24px;
font: 600 14px Inter, sans-serif;
```

### Profile Card
```css
background: #FFFFFF;
border-radius: 8px;
padding: 24px;
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
```

### Connection Status Badge
```css
background: #E7F3EC;
color: #057642;
padding: 4px 10px;
border-radius: 4px;
font: 600 12px Inter, sans-serif;
```

## 5. Do's and Don'ts

### ✅ Do
- Use pill-shaped buttons (24px border-radius) as the signature element
- Apply the warm off-white (`#F3F2EF`) background
- Keep CTAs in LinkedIn blue (`#0077B5`)

### ❌ Don't
- Use gradients on any element
- Add playful illustrations
- Apply drop shadows (use subtle borders instead)