# Investor Deck Skill

> Generates a startup pitch deck: problem, solution, market size, product, traction, team, financials, and ask. The format for seed/Series A pitch meetings.

## Metadata

**Name:** investor-deck
**Description:** Startup pitch deck with problem, solution, market, product, traction, team, and funding ask.
**Trigger Keywords:** "pitch deck", "investor deck", "startup deck", "funding page", "fundraising", "pitch page", "series A"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `company_name` | string | ✓ | — |
| `tagline` | string | ✓ | — |
| `problem` | string | ✓ | — |
| `solution` | string | ✓ | — |
| `market_size` | string | ✓ | — |
| `traction` | array | ✓ | [] |
| `team_size` | number | — | 5 |
| `raise_amount` | string | ✓ | — |
| `use_of_funds` | string | ✓ | — |

---

## Required Sections (in pitch deck order)

1. **Cover** — Company name (large), tagline, logo mark
2. **Problem** — Pain point description, supporting data/stat
3. **Solution** — How the product solves it (1-2 screenshots/mockups)
4. **Market Size** — TAM/SAM/SOM with rationale
5. **Product** — Screenshot mockup (CSS placeholder), key features
6. **Traction** — 3-4 metrics (MRR, users, growth rate, retention)
7. **Business Model** — How you make money
8. **Competition** — Brief comparison table
9. **Team** — 4 key founders (name, role, one-line credential)
10. **The Ask** — How much raising, what for, expected runway
11. **Contact** — Email, website, LinkedIn

---

## Design Rules

- 10-12 slides = typical deck length
- Each section = one "slide" (scrollable page or `<section>`)
- Slide numbers visible
- Cover: company name at 64px+, tagline below
- Metrics: large numbers, growth percentages
- Team: avatar + name + role (no photos, use `i.pravatar.cc`)
- Use saas-launchpad or portfolio-pro tokens
- All CSS inline
- Fully responsive

---

## Output

Single file: `index.html` with each section as a full-viewport section

## Self-Check

- [ ] At least 10 slides/sections
- [ ] Company name is the largest text on cover
- [ ] Traction section shows 3+ real metrics
- [ ] The Ask section clearly states amount and use
- [ ] Contact information present
- [ ] Mobile: slides stack vertically, readable