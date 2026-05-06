# Indian Fintech Design System

> Category: Fintech
> Inspired by the trust-first aesthetic of Paytm, PhonePe, and government UPI interfaces. Green is money, white is clarity, dark is authority.

## 1. Visual Theme & Atmosphere

> Clean, trustworthy, financial. The palette says "your money is safe." Green evokes growth and digital payments. White space signals transparency. No gradients, no gimmicks — just clear hierarchy that a first-time UPI user can navigate in 3 seconds.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FFFFFF` | Page backgrounds |
| **Foreground** | `#1A1A1A` | Primary text |
| **Accent** | `#00D09C` | Brand primary — CTAs, links, success (PhonePe green) |
| **Accent Dark** | `#00A877` | Hover/pressed state for accent |
| **Accent Light** | `#E6FAF5` | Accent tint backgrounds |
| **Muted** | `#6B7280` | Secondary text |
| **Border** | `#E5E7EB` | Dividers |
| **Surface** | `#F9FAFB` | Cards, alternate sections |
| **Success** | `#00D09C` | Success states |
| **Warning** | `#F59E0B` | Warning states |
| **Danger** | `#EF4444` | Error/danger |
| **UPI Blue** | `#1A3B6B` | Dark sections, headers (government portal reference) |
| **Gold** | `#D4AF37` | Premium indicators, rewards |

### Brand Gradient (sparingly)
```css
/* Only for hero section backdrop */
background: linear-gradient(180deg, #00D09C 0%, #00A877 100%);
```

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Inter', 'Noto Sans', -apple-system, system-ui, sans-serif;
```

**Weights:**
- Headings: `600-700`
- Body: `400-500`
- Financial figures: tabular numerals (`font-variant-numeric: tabular-nums`)

**Type Scale (px):**
```
12 · 13 · 14 · 16 · 18 · 24 · 32 · 40 · 48
```

**Financial displays (hero numbers):**
```css
font-variant-numeric: tabular-nums;
letter-spacing: -0.02em;
font-weight: 700;
```

## 4. Component Stylings

### Buttons

**Primary (Green)**
```css
background: #00D09C;
color: #FFFFFF;
padding: 12px 24px;
border-radius: 10px;
font: 600 16px Inter, sans-serif;
border: none;
```
```css
:hover { background: #00A877; }
:active { background: #008F65; }
```

**Secondary**
```css
background: transparent;
color: #00D09C;
border: 1.5px solid #00D09C;
padding: 11px 23px;
border-radius: 10px;
font: 600 16px Inter, sans-serif;
```

**Dark (UPI-style)**
```css
background: #1A3B6B;
color: #FFFFFF;
padding: 12px 24px;
border-radius: 10px;
font: 600 16px Inter, sans-serif;
```

### Cards
```css
background: #FFFFFF;
border: 1px solid #E5E7EB;
border-radius: 12px;
padding: 20px;
box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
```

### Input Fields
```css
border: 1.5px solid #E5E7EB;
border-radius: 10px;
padding: 11px 14px;
font: 400 16px Inter, sans-serif;
```
```css
:focus { border-color: #00D09C; outline: none; box-shadow: 0 0 0 3px rgba(0, 208, 156, 0.15); }
```

### Badges
```css
background: #E6FAF5;
color: #00D09C;
padding: 3px 10px;
border-radius: 20px;
font: 500 12px Inter, sans-serif;
```

## 5. Layout Principles

| Property | Value |
|----------|-------|
| Grid | 12-column |
| Max-width | 1100px |
| Gutters | 24px |
| Section spacing | 56px desktop, 32px mobile |

**Card grid pattern:** 3 columns desktop, 2 tablet, 1 mobile

## 6. Accessibility

- All text must meet WCAG AA contrast (4.5:1 minimum)
- Green accent on white must be tested — use `#00A877` for small text
- Focus states must be clearly visible (green ring, not just color change)

## 7. Do's and Don'ts

### ✅ Do
- Use tabular numerals for financial figures
- Keep CTAs in green (`#00D09C`) — it's the trust signal
- Apply the UPI blue (`#1A3B6B`) for dark footer or dark header
- Show clear transaction status (success/warning/danger)

### ❌ Don't
- Use gradients on financial data or numbers
- Show fake "loading" animations on transaction states
- Use green for anything other than primary brand/financial actions
- Make users hunt for the primary action