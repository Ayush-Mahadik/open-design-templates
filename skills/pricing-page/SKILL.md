# Pricing Page Skill

> Generates a clear, conversion-focused pricing page with multiple tiers. Shows features, limitations, and CTAs for each tier.

## Metadata

**Name:** pricing-page
**Description:** Generate a pricing comparison page with 2-4 tiers, feature lists, and CTA buttons.
**Trigger Keywords:** "pricing", "plans", "compare plans", "subscription", "tiers", "cost", "how much"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `product_name` | string | ✓ | — |
| `tagline` | string | ✓ | — |
| `tiers` | array | ✓ | — |

### Tier item:
```typescript
{
  name: string;          // e.g. "Starter", "Pro", "Enterprise"
  price: string;         // e.g. "₹0", "$29", "Custom"
  period: string;        // e.g. "/month", "/year", "one-time"
  description: string;   // one-liner
  features: string[];    // what's included
  limitations?: string[]; // what's NOT included
  highlighted?: boolean;  // show as "Most Popular"
  cta: string;           // button label
}
```

---

## Required Sections

1. **Page Header** — Product name, tagline, optional toggle (monthly/annual)
2. **Pricing Cards** — 2-4 tier cards side by side, highlighted card visually distinct
3. **Feature Comparison Table** — Optional full comparison table below cards
4. **FAQ** — 3-4 common pricing questions (use `<details>`)
5. **Footer CTA** — Final "Get Started" band

---

## Design Rules

- Cards in a single row (3 max shown, 1 on mobile)
- Highlighted card has accent border + background tint + shadow
- Price is the dominant visual element (large font, prominent)
- Limitations shown in muted text with strikethrough or "✗" prefix
- Use DESIGN.md tokens — no invented colors
- All CSS inline in `<style>` block
- Responsive: stack to single column on mobile

---

## Output

Single file: `index.html`

## Self-Check

- [ ] At least 3 tiers shown
- [ ] Highlighted tier is visually distinct (border + background)
- [ ] FAQ uses `<details>`/`<summary>`
- [ ] Mobile: cards stack vertically
- [ ] All CTAs are clearly labeled