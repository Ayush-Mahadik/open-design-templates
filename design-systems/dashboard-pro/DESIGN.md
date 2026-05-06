# Dashboard Pro Design System

> Category: Analytics & Data
> The precision of a Bloomberg terminal meets the clarity of a Linear issue tracker. Data-dense, zero wasted space, and built for people who live in dashboards. Dark-mode first, with carefully calibrated surface elevations for information hierarchy.

## 1. Visual Theme & Atmosphere

> Information is the UI. No decorative chrome, no marketing gradients — just data presented at maximum clarity. The system is built for analytics dashboards, admin panels, and monitoring tools where every extra pixel spent on UI chrome is a pixel stolen from data.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#0F1117` | App shell background |
| **Surface 0** | `#161B22` | Default panel background (GitHub dark-inspired) |
| **Surface 1** | `#1C2128` | Card background |
| **Surface 2** | `#22272E` | Input, hover states |
| **Border** | `#30363D` | Dividers, borders |
| **Foreground** | `#E6EDF3` | Primary text |
| **Muted** | `#7D8590` | Secondary text, labels |
| **Accent** | `#2F81F7` | Primary CTAs, active states (blue) |
| **Accent Glow** | `rgba(47, 129, 247, 0.2)` | Focus rings |
| **Success** | `#3FB950` | Positive change, up trend |
| **Danger** | `#F85149` | Negative change, down trend, error |
| **Warning** | `#D29922` | Caution, neutral trend |
| **Chart Blue** | `#58A6FF` | Primary data series |
| **Chart Green** | `#56D364` | Secondary data series |
| **Chart Orange** | `#FFA657` | Tertiary data series |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Inter', -apple-system, system-ui, sans-serif;
font-family: 'JetBrains Mono', monospace; /* for numbers, IDs, codes */
```

**Numbers/Stats:** JetBrains Mono, tabular numerals, weight 600
**Labels/Body:** Inter, weight 400-500

**Type Scale (px):**
```
11 · 12 · 13 · 14 · 16 · 20 · 24 · 32
```

## 4. Component Stylings

### Metric Card
```css
background: #161B22;
border: 1px solid #30363D;
border-radius: 6px;
padding: 20px;
```
Shows: label (muted, 12px), value (32px mono bold), change indicator (colored %, arrow icon)

### Data Table
```css
background: #161B22;
border: 1px solid #30363D;
border-radius: 6px;
overflow: hidden;
```
Header row: `#1C2128` background, uppercase 11px label, letter-spacing 0.05em
Data rows: 1px bottom border `#30363D`

### Chart Container
```css
background: #161B22;
border: 1px solid #30363D;
border-radius: 6px;
padding: 20px;
```

### Sidebar Navigation
```css
background: #161B22;
border-right: 1px solid #30363D;
```
Active item: left border 2px `#2F81F7`, background `#1C2128`

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Sidebar | 240px fixed |
| Header | 56px fixed |
| Card gap | 16px |
| Section spacing | 24px |
| Border-radius | 6px (all cards), 4px (buttons/inputs) |

## 6. Do's and Don'ts

### ✅ Do
- Use surface elevation changes (not shadows) to create hierarchy
- Apply tabular numerals to all financial/statistical figures
- Show trend indicators with both color and arrow symbol
- Keep the sidebar fixed and always visible

### ❌ Don't
- Use drop shadows on dark surfaces
- Use emoji in metric labels — SVG icons only
- Show more than 6 data series in one chart
- Use border-radius > 6px