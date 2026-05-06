# About Page Skill

> Generates a company/organization about page with story, team, values, and contact. Clean, narrative-led layout that builds trust and human connection.

## Metadata

**Name:** about-page
**Description:** Generate an about page with company story, team, values, and contact information.
**Trigger Keywords:** "about", "about us", "our story", "company", "team", "who we are", "mission"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `company_name` | string | ✓ | — |
| `tagline` | string | ✓ | — |
| `founded_year` | number | — | 2024 |
| `story` | string | ✓ | — |
| `mission` | string | ✓ | — |
| `vision` | string | — | — |
| `values` | array | ✓ | — |
| `team` | array | ✓ | — |
| `stats` | array | — | [] |
| `contact_email` | string | — | — |

### Value:
```typescript
{ title: string; description: string }
```

### Team member:
```typescript
{ name: string; role: string; bio?: string; image?: string }
```

### Stat:
```typescript
{ value: string; label: string }
```

---

## Required Sections

1. **Hero** — Company name, tagline, founding year
2. **Our Story** — Narrative paragraphs (how it started, why)
3. **Mission & Vision** — Two distinct paragraphs
4. **Stats** — Row of key numbers (users, revenue, countries, etc.)
5. **Our Values** — 3-4 cards, each with title and description
6. **Team** — Grid of team member cards (photo, name, role, bio)
7. **Contact** — Email address, optional location, CTA

---

## Design Rules

- Narrative layout — story comes before features
- Team photos: use `https://i.pravatar.cc/80?img=N` for realistic placeholders
- Stats: large display numbers with small labels
- Values: icon (SVG) + title + description in cards
- Use DESIGN.md tokens
- All CSS inline in `<style>` block
- No external JS
- Fully responsive

---

## Output

Single file: `index.html`

## Self-Check

- [ ] Story section has at least 2 narrative paragraphs
- [ ] At least 3 team members shown
- [ ] At least 3 values listed
- [ ] Stats shown as large numbers with labels
- [ ] Contact email is a `mailto:` link
- [ ] Mobile: team cards stack to single column