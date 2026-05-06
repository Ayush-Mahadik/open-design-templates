# Indian Government Portal Design System

> Category: Government
> The design language ofindia.gov.in, DigiLocker, and UMANG. Accessible, formal, trustworthy. Ashoka Blue anchors every interaction. The system must work for a rural user on a 2G connection as well as an urban taxpayer filing returns.

## 1. Visual Theme & Atmosphere

> Formal, accessible, and deeply functional. The Ashoka Chakra blue (`#1A4496`) as the singular brand authority. White backgrounds maximize readability and minimize cognitive load. No decorative elements — every pixel serves the citizen. WCAG AA accessibility is non-negotiable.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FFFFFF` | Page backgrounds |
| **Foreground** | `#1A1A1A` | Primary text |
| **Ashoka Blue** | `#1A4496` | Primary CTAs, headers, links (govt. blue) |
| **Ashoka Blue Light** | `#EBF0FA` | Tinted backgrounds, hover states |
| **Ashoka Blue Dark** | `#123570` | Hover for deep elements |
| **Muted** | `#6B7280` | Secondary text |
| **Border** | `#D1D5DB` | Dividers |
| **Surface** | `#F9FAFB` | Alternating sections |
| **Success** | `#16A34A` | Application approved |
| **Warning** | `#D97706` | Pending, under review |
| **Danger** | `#DC2626` | Rejected, error |
| **Info** | `#1A4496` | Informational notices |

### Accessibility Note
All foreground/background combinations must maintain 4.5:1 contrast ratio minimum. Ashoka Blue (`#1A4496`) on white achieves 7.2:1 — safe for all body text.

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Noto Sans', 'Noto Sans Devanagari', -apple-system, system-ui, sans-serif;
/* Must support both Latin and Devanagari scripts */
```

**Headings:** weight 600-700
**Body:** weight 400

**Type Scale (px):**
```
14 · 16 · 18 · 20 · 24 · 32 · 40
```

**Note on line-height:** Minimum 1.6 for body text to support dyslexia-friendly reading.

## 4. Component Stylings

### Buttons

**Primary (Ashoka Blue)**
```css
background: #1A4496;
color: #FFFFFF;
padding: 12px 24px;
border-radius: 6px;
font: 600 16px Noto Sans, sans-serif;
border: none;
```

**Secondary (Outlined)**
```css
background: transparent;
color: #1A4496;
border: 1.5px solid #1A4496;
padding: 11px 23px;
border-radius: 6px;
font: 600 16px Noto Sans, sans-serif;
```

### Cards (Form Cards / Notice Cards)
```css
background: #FFFFFF;
border: 1px solid #D1D5DB;
border-radius: 8px;
padding: 24px;
```

### Form Inputs
```css
border: 1px solid #D1D5DB;
border-radius: 4px;
padding: 10px 14px;
font: 400 16px Noto Sans, sans-serif;
```
```css
:focus { border-color: #1A4496; outline: none; box-shadow: 0 0 0 3px rgba(26, 68, 150, 0.15); }
```

### Notice / Alert Boxes
```css
background: #EBF0FA;
border-left: 4px solid #1A4496;
padding: 16px 20px;
border-radius: 0 8px 8px 0;
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Grid | 12-column |
| Max-width | 1200px |
| Gutters | 24px |
| Section spacing | 48px desktop, 32px mobile |
| Button border-radius | 6px |
| Card border-radius | 8px |

## 6. Accessibility Requirements

- All interactive elements must have visible focus states
- Minimum touch target: 44x44px on mobile
- Form error messages must be associated with inputs via `aria-describedby`
- Status badges must have text labels (not just color)
- Language toggle must be prominent for Hindi/English sites

## 7. Do's and Don'ts

### ✅ Do
- Use Ashoka Blue (`#1A4496`) as the sole brand color
- Keep form labels visible at all times (never rely on placeholder text alone)
- Show clear status indicators (approved/pending/rejected) with both color AND icon/text
- Support Devanagari script via Noto Sans Devanagari

### ❌ Don't
- Use decorative illustrations that slow page load on low-bandwidth connections
- Use bold or italicized text to indicate emphasis (underline instead)
- Rely solely on color to convey meaning (always pair with text/icon)
- Use border-radius greater than 8px on any element