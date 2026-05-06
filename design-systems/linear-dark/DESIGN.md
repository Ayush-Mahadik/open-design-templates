# Linear Dark Design System

> Category: Developer Tools
> The exact aesthetic of Linear: deep dark UI, subtle surface layers, precision typography, keyboard-first interactions. Built for issue trackers, dev tools, and project management apps where velocity and clarity are the product.

## 1. Visual Theme & Atmosphere

> Linear's UI is famous for feeling "fast" — not just responsive, but visually fast. The deep dark surfaces, subtle elevation differences, and minimal borders create a sense of precision. This is the benchmark for modern developer tools UI.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#0D0D0F` | App shell |
| **Surface 0** | `#111113` | Base panels |
| **Surface 1** | `#17171A` | Cards, sidebars |
| **Surface 2** | `#1C1C1F` | Inputs, hover |
| **Border** | `#2A2A2E` | Dividers |
| **Border Active** | `#3D3D42` | Focus borders |
| **Foreground** | `#EDEDEF` | Primary text |
| **Muted** | `#8A8A8E` | Secondary text |
| **Accent** | `#5E6AD2` | Primary actions (Linear purple) |
| **Accent Alt** | `#8BBBFF` | Links, secondary accent |
| **Success** | `#4ACA6B` | Done, resolved |
| **Warning** | `#E5A000` | In progress |
| **Danger** | `#EB5757` | Cancelled, deleted |
| **Priority** | `#FF6435` | Urgent priority |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Inter', -apple-system, system-ui, sans-serif;
```

**Numbers/IDs:** weight 500, tabular-nums

**Type Scale (px):**
```
11 · 12 · 13 · 14 · 16 · 18 · 20 · 24 · 32
```

## 4. Component Stylings

### Sidebar Nav Item
```css
padding: 6px 10px;
border-radius: 6px;
font: 500 13px Inter, sans-serif;
color: #8A8A8E;
```
```css
:hover { color: #EDEDEF; background: #1C1C1F; }
.active { color: #EDEDEF; background: #1C1C1F; }
.active { border-left: 2px solid #5E6AD2; padding-left: 8px; }
```

### Issue Card
```css
background: #17171A;
border: 1px solid #2A2A2E;
border-radius: 6px;
padding: 12px 14px;
```
Icon (left) + identifier + title + label chips + assignee avatar (right)

### Status Badge
```css
font: 600 11px Inter, sans-serif;
text-transform: uppercase;
letter-spacing: 0.04em;
/* Backlog: muted | In Progress: warning | Done: success | Cancelled: danger */
```

## 5. Do's and Don'ts

### ✅ Do
- Use surface elevation (not shadow) for hierarchy on dark
- Apply subtle borders (`#2A2A2E`) to define containers
- Keep active nav items with left border accent
- Use tabular numerals for IDs, counts, and stats

### ❌ Don't
- Use drop shadows on dark surfaces
- Use more than 5px border-radius
- Apply gradients to any surface
- Use emoji in UI — SVG icons only