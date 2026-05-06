# SaaS Launchpad Design System

> Category: SaaS
> The design confidence of Stripe, Linear, and Vercel distilled into an 8-section landing page system. Clean white canvas, signature purple, and a hero that converts. Built for B2B SaaS products targeting global markets.

## 1. Visual Theme & Atmosphere

> Stripe-grade minimal. The purple gradient is the only luxury — everything else earns its place through clarity. Built to close enterprise deals. The system communicates: "we're serious, we've done this before, and we respect your time."

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FFFFFF` | Page backgrounds |
| **Foreground** | `#0F0F0F` | Primary text |
| **Accent Purple** | `#7C3AED` | Primary CTAs, brand moments |
| **Accent Purple Light** | `#EDE9FE` | Badges, tinted surfaces |
| **Accent Purple Mid** | `#A78BFA` | Decorative elements |
| **Muted** | `#71717A` | Secondary text |
| **Border** | `#E4E4E7` | Dividers, card borders |
| **Surface** | `#FAFAFA` | Alternating sections, cards |
| **Success** | `#16A34A` | Success states |
| **Warning** | `#D97706` | Warning states |
| **Danger** | `#DC2626` | Error states |
| **Dark** | `#0F0F0F` | Dark hero, dark footer |

### Gradients (hero and logo strip only)
```css
background: linear-gradient(135deg, #7C3AED 0%, #4F46E5 50%, #2563EB 100%);
```

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Inter', -apple-system, system-ui, sans-serif;
```

**Headings:** weight 600-700, tracking -0.03em on display sizes
**Body:** weight 400-500, line-height 1.6

**Type Scale (px):**
```
12 · 14 · 16 · 18 · 20 · 24 · 32 · 40 · 56 · 72
```

## 4. Component Stylings

### Buttons

**Primary (Purple)**
```css
background: #7C3AED;
color: #FFFFFF;
padding: 12px 24px;
border-radius: 8px;
font: 600 16px Inter, sans-serif;
border: none;
box-shadow: 0 4px 14px rgba(124, 58, 237, 0.3);
```
```css
:hover { background: #6D28D9; box-shadow: 0 6px 20px rgba(124, 58, 237, 0.4); }
```

**Ghost (Outlined)**
```css
background: transparent;
color: #7C3AED;
border: 1.5px solid #A78BFA;
padding: 11px 23px;
border-radius: 8px;
font: 600 16px Inter, sans-serif;
```
```css
:hover { background: #EDE9FE; }
```

### Cards (Pricing / Feature cards)
```css
background: #FFFFFF;
border: 1px solid #E4E4E7;
border-radius: 12px;
padding: 28px;
```
```css
:hover { border-color: #A78BFA; }
```

**Highlighted Card (Most Popular)**
```css
background: #FAFAFA;
border: 2px solid #7C3AED;
border-radius: 12px;
padding: 28px;
box-shadow: 0 4px 20px rgba(124, 58, 237, 0.12);
```

### Badges
```css
background: #EDE9FE;
color: #7C3AED;
padding: 4px 12px;
border-radius: 20px;
font: 600 12px Inter, sans-serif;
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Grid | 12-column |
| Max-width | 1200px |
| Gutters | 24px |
| Section spacing | 80px desktop, 48px mobile |
| Hero section | Full viewport height or 60vh minimum |

## 6. Section Order (Landing Page)

1. **Navigation** — Logo + links + CTA (sticky, blur backdrop)
2. **Hero** — Headline + subheadline + dual CTAs + product screenshot
3. **Social Proof** — Logo strip (greyscale, 6-8 logos)
4. **Features** — 3-column grid with icons
5. **How It Works** — 3-step horizontal flow
6. **Pricing** — 3-tier cards
7. **Testimonials** — 2-3 quotes with avatars
8. **CTA** — Dark gradient band with email signup
9. **Footer** — Links + copyright

## 7. Do's and Don'ts

### ✅ Do
- Use the purple gradient only in hero and logo strip sections
- Apply Inter as the only typeface (system-ui fallback must work)
- Show a product screenshot or dashboard mockup in the hero
- Keep pricing tier cards identical in size and structure

### ❌ Don't
- Use more than one gradient direction on a page
- Add drop shadows to feature icon containers (keep flat)
- Use emoji in feature cards — SVG icons only
- Show more than 3 pricing tiers (it creates decision fatigue)