# Notion Clone Design System

> Category: Productivity & SaaS
> The exact aesthetic of Notion: clean white canvas, subtle gray accents, elegant typography, content-first layout. Built for documentation tools, wikis, and productivity apps that compete with Notion or extend it.

## 1. Visual Theme & Atmosphere

> Zero visual noise. Everything is white space and content. The interface dissolves into the background — the user's notes, documents, and ideas are the UI. Typography does all the work: hierarchy, spacing, and the occasional colored tag.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FFFFFF` | Canvas |
| **Sidebar** | `#F7F6F3` | Sidebar background (warm off-white) |
| **Foreground** | `#37352F` | Primary text (Notion's signature warm black) |
| **Muted** | `#9B9A97` | Timestamps, labels |
| **Border** | `#E9E9E7` | Dividers |
| **Accent** | `#2383E2` | Links, active states |
| **Tag Red** | `#FFD5D5` / `#EB5757` | Tag background / text |
| **Tag Blue** | `#DBEAFE` / `#2563EB` | Tag background / text |
| **Tag Green** | `#D1FAE5` / `#059669` | Tag background / text |
| **Tag Yellow** | `#FEF3C7` / `#D97706` | Tag background / text |
| **Tag Purple** | `#EDE9FE` / `#7C3AED` | Tag background / text |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'ui-sans-serif', 'Noto Sans', -apple-system, system-ui, sans-serif;
/* Notion uses system fonts — don't force a specific web font */
/* Headings: weight 600 */
/* Body: weight 400, line-height 1.5 */
```

**Type Scale (px):**
```
12 · 14 · 16 · 18 · 20 · 24 · 28 · 32 · 40 · 56
```

**Page title:** 40px, weight 700
**Section heading:** 24-28px, weight 600
**Body:** 16px, weight 400, line-height 1.6

## 4. Component Stylings

### Blockquote
```css
border-left: 3px solid #37352F;
padding: 4px 0 4px 16px;
color: #6B6B6B;
font-style: italic;
```

### Todo Checkbox
```css
width: 16px;
height: 16px;
border: 1.5px solid #9B9A97;
border-radius: 3px;
```
Checked: `background: #2383E2; border-color: #2383E2; color: #FFFFFF;`

### Page Card (in sidebar)
```css
padding: 4px 12px;
border-radius: 4px;
font: 14px Noto Sans, sans-serif;
```
```css
:hover { background: rgba(0, 0, 0, 0.05); }
```

### Inline Code
```css
background: rgba(135, 131, 120, 0.15);
color: #EB5757;
padding: 2px 6px;
border-radius: 3px;
font: 400 14px ui-monospace, monospace;
```

## 5. Do's and Don'ts

### ✅ Do
- Keep backgrounds pure white (`#FFFFFF`)
- Use warm black text (`#37352F`), never pure black
- Apply left-border blockquotes
- Use tags only as colored pills (square corners, not rounded)

### ❌ Don't
- Use drop shadows anywhere
- Add decorative elements or illustrations
- Use bold or italic for emphasis (use hierarchy instead)
- Apply gradients to any surface