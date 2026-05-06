# Real Estate Skill

> Generates a property listing page with hero image, key details, amenities, floor plan, and enquiry form. Clean, trustworthy, designed for high-value transactions.

## Metadata

**Name:** real-estate
**Description:** Property listing page with hero, details, amenities, floor plan, and enquiry form.
**Trigger Keywords:** "property listing", "real estate", "apartment for sale", "home page", "property page", "listing"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `property_name` | string | ✓ | — |
| `price` | string | ✓ | — |
| `location` | string | ✓ | — |
| `bedrooms` | number | ✓ | — |
| `bathrooms` | number | ✓ | — |
| `area_sqft` | number | ✓ | — |
| `property_type` | string | ✓ | "Apartment" |
| `description` | string | ✓ | — |
| `amenities` | array | — | [] |
| `highlights` | array | — | [] |

---

## Required Sections

1. **Gallery Hero** — Main image (16:9), thumbnail strip below
2. **Property Header** — Name, price (prominent), location + type chips
3. **Key Stats** — Bedrooms, bathrooms, area, possession date (4 stats in a row)
4. **Description** — 2-3 paragraphs
5. **Amenities** — Icon grid (wifi, parking, gym, pool, etc.)
6. **Location & Neighbourhood** — Text description of nearby landmarks
7. **Enquiry Form** — Name, phone, email, message, submit
8. **Similar Properties** — 3 related listing cards

---

## Design Rules

- Price is the dominant number in the hero
- Key stats shown as icon + number + label (bed icon + 3 + bedrooms)
- Amenities: 2-3 column icon grid
- Use DESIGN.md tokens
- All CSS inline
- Fully responsive

---

## Output

Single file: `index.html`

## Self-Check

- [ ] Price shown prominently in hero section
- [ ] At least 4 key stats displayed
- [ ] At least 6 amenities with icons
- [ ] Enquiry form is accessible
- [ ] Mobile: gallery thumbnails scroll horizontally