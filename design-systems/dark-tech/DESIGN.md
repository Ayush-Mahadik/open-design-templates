# Dark Tech Developer Design System

> Category: Developer Tools
> Terminal-inspired, information-dense, zero fluff. The aesthetic of Linear, Raycast, and Warp — dark surfaces, monospace accents, syntax-highlighted color pops. Built for developer tools, CLI dashboards, and code-centric interfaces.

## 1. Visual Theme & Atmosphere

> Information density over whitespace. Every pixel earns its place. The system is built for developers who live in terminals and expect precision — no decorative rounded corners, no marketing gradients, just clean dark UI that gets out of the way.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#0D0D0D` | Page/app background |
| **Surface 0** | `#141414` | Default card/panel background |
| **Surface 1** | `#1C1C1C` | Elevated card/hover |
| **Surface 2** | `#262626` | Input fields, code blocks |
| **Border** | `#2A2A2A` | Dividers, card borders |
| **Border Active** | `#404040` | Focus, hover borders |
| **Foreground** | `#EDEDED` | Primary text |
| **Muted** | `#8A8A8A` | Secondary text, labels |
| **Accent** | `#7C3AED` | Purple — links, active states |
| **Success** | `#22C55E` | Green — success, connected, active |
| **Warning** | `#F59E0B` | Orange — warnings |
| **Danger** | `#EF4444` | Red — errors, disconnected |
| **Info** | `#3B82F6` | Blue — info, links |

### Code/terminal accents:
- Keyword: `#C084FC` (purple)
- String: `#86EFAC` (green)
- Number: `#FCD34D` (yellow)
- Comment: `#6B7280` (muted)

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, monospace;
/* Body fallback: */
font-family: 'Inter', -apple-system, system-ui, sans-serif;
```

**Mono:** JetBrains Mono for all code, CLI output, and technical labels
**Sans:** Inter for prose, descriptions, and non-technical UI

**Type Scale (px):**
```
11 · 12 · 13 · 14 · 16 · 18 · 24 · 32
```

## 4. Component Stylings

### Buttons

**Primary (Ghost)**
```css
background: transparent;
color: #7C3AED;
border: 1px solid #404040;
padding: 8px 16px;
border-radius: 6px;
font: 500 13px Inter, sans-serif;
```
```css
:hover { background: #1C1C1C; border-color: #7C3AED; }
```

**Danger**
```css
background: transparent;
color: #EF4444;
border: 1px solid #EF4444;
padding: 8px 16px;
border-radius: 6px;
font: 500 13px Inter, sans-serif;
```

### Code Block
```css
background: #141414;
border: 1px solid #2A2A2A;
border-radius: 8px;
padding: 16px;
font: 400 13px JetBrains Mono, monospace;
overflow-x: auto;
```

### Sidebar Navigation Item
```css
color: #8A8A8A;
padding: 8px 12px;
border-radius: 6px;
font: 500 13px Inter, sans-serif;
```
```css
:hover { color: #EDEDED; background: #1C1C1C; }
.active { color: #EDEDED; background: #1C1C1C; border-left: 2px solid #7C3AED; }
```

### Status Indicator
```css
width: 8px;
height: 8px;
border-radius: 50%;
/* Success: #22C55E | Warning: #F59E0B | Danger: #EF4444 | Info: #3B82F6 */
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Sidebar width | 240px (fixed) |
| Max-width | none (full-width app) |
| Border-radius | 4px (inputs), 6px (cards), 8px (code blocks) |
| Section spacing | 24px between related items, 48px between groups |

## 6. Do's and Don'ts

### ✅ Do
- Use monospace fonts for any code, IDs, hashes, or technical strings
- Apply subtle surface elevation changes (not shadows) for hierarchy
- Use colored status dots for live system states

### ❌ Don't
- Use drop shadows on dark surfaces — use border color changes instead
- Use rounded corners > 8px
- Add decorative elements or illustrations
- Use emoji in the UI — use SVG icons only