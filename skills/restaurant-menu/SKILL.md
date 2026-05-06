# Restaurant Menu Skill

> Category: Food & Hospitality
> Generates a beautifully formatted restaurant menu with categories, dishes, prices, and dietary tags. Warm, appetizing, and immediately scannable.

## Metadata

**Name:** restaurant-menu
**Description:** Restaurant menu with categories, dishes, prices, and dietary tags.
**Trigger Keywords:** "menu", "restaurant menu", "food menu", "cafe menu", "dishes list", "menu card"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `restaurant_name` | string | ✓ | — |
| `cuisine` | string | ✓ | — |
| `categories` | array | ✓ | — |

### Category:
```typescript
{ name: string; dishes: { name: string; description: string; price: string; tags?: string[] }[] }
```

### Dietary tags (use sparingly):
`"Veg"`, `"Non-Veg"`, `"Vegan"`, `"GF"` (gluten-free), `"Spicy"`, `"Bestseller"`

---

## Required Sections (in order)

1. **Header** — Restaurant name, cuisine type, tagline, small decorative element
2. **Menu Categories** — Each category has a heading and a list of dishes
3. **Dish Card** — Name (bold), description, price (right-aligned), dietary tags as small badges
4. **Footer** — Address, phone, hours

---

## Design Rules

- Clean, warm aesthetic — food is the hero
- Veg items get a small green dot indicator, Non-Veg get a small red dot
- Bestseller gets an orange "Bestseller" badge
- Spicy gets a 🔥 emoji (used sparingly)
- Prices right-aligned in dish cards
- No external images required (decorative only)
- All CSS inline in `<style>` block
- Use DESIGN.md tokens — no invented colors
- Responsive: single column on mobile, 2 columns on tablet+

---

## Output

Single file: `index.html` (self-contained)

## Self-Check

- [ ] Vegetarian and non-vegetarian dishes have clear visual indicators
- [ ] At least 3 categories with 3+ dishes each
- [ ] Prices are consistently formatted (₹ symbol for INR)
- [ ] No placeholder dish names (use real food names)
- [ ] Footer has address and contact information