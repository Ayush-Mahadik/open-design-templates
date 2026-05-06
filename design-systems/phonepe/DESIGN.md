# PhonePe Digital Payments Design System

> Category: Fintech
> The purple confidence of PhonePe. Deep indigo on white, with gold accents for premium moments. Built for UPI payments, recharges, and financial services where trust and speed are the product.

## 1. Visual Theme & Atmosphere

> PhonePe purple (`#5B3F9D`) as the brand anchor. White clean canvas. Gold (`#D4AF37`) for money, rewards, and cashback. The system communicates security and modernity — this is how India pays now.

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Background** | `#FFFFFF` | Page backgrounds |
| **Foreground** | `#1A1A2E` | Primary text |
| **PhonePe Purple** | `#5B3F9D` | Primary CTAs, brand moments |
| **PhonePe Purple Light** | `#F0EBF7` | Tinted backgrounds |
| **PhonePe Purple Dark** | `#4A3280` | Hover state |
| **Gold Accent** | `#D4AF37` | Cashback, rewards, money-related |
| **Gold Light** | `#FDF8E8` | Gold-tinted backgrounds |
| **Success Green** | `#16A34A` | Payment success, balance |
| **Muted** | `#6B7280` | Secondary text |
| **Border** | `#E5E5E5` | Dividers |

## 3. Typography Rules

**Font Stack:**
```css
font-family: 'Inter', 'Noto Sans', -apple-system, system-ui, sans-serif;
```

**Headings:** weight 600-700
**Body:** weight 400-500

**Financial figures:**
```css
font-variant-numeric: tabular-nums;
font-weight: 700;
```

## 4. Component Stylings

### Buttons

**Primary (Purple)**
```css
background: #5B3F9D;
color: #FFFFFF;
padding: 14px 28px;
border-radius: 12px;
font: 600 16px Inter, sans-serif;
border: none;
```

**Money/Pay Button (Gold-tinted)**
```css
background: linear-gradient(135deg, #D4AF37 0%, #B8942E 100%);
color: #FFFFFF;
padding: 14px 28px;
border-radius: 12px;
font: 700 16px Inter, sans-serif;
border: none;
```

### Balance Card
```css
background: linear-gradient(135deg, #5B3F9D 0%, #4A3280 100%);
color: #FFFFFF;
border-radius: 16px;
padding: 24px;
```

### Transaction Item
```css
border-bottom: 1px solid #E5E5E5;
padding: 14px 0;
```
Show: merchant icon (initials or SVG), name, date, amount (green for credit, red for debit)

## 5. Do's and Don'ts

### ✅ Do
- Use purple for brand CTAs, gold for money/reward moments
- Show transaction history with clear credit/debit color coding
- Apply tabular numerals for all financial figures

### ❌ Don't
- Use red for merchant payment amounts (only use for "received" debit)
- Apply gradients to transaction cards
- Use more than 2 brand colors per screen