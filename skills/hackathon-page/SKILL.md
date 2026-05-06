# Hackathon Page Skill

> Generates a high-energy hackathon landing page: countdown timer, prize pool, tracks, sponsors, and registration. Built for developer communities and student tech festivals.

## Metadata

**Name:** hackathon-page
**Description:** Hackathon landing page with countdown, prize pool, tracks, sponsors, and team registration.
**Trigger Keywords:** "hackathon", "hackathon landing", "dev competition", "buildathon", "coding competition"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `event_name` | string | ✓ | — |
| `tagline` | string | ✓ | — |
| `start_date` | string | ✓ | — |
| `end_date` | string | ✓ | — |
| `location` | string | ✓ | "Online" |
| `prize_pool` | string | ✓ | — |
| `tracks` | array | ✓ | [] |
| `sponsors` | array | — | [] |
| `max_team_size` | number | — | 4 |

---

## Required Sections

1. **Hero** — Event name (large), tagline, countdown timer (days/hours/mins/secs), "Register Now" CTA
2. **Tracks** — 3-4 track cards with icon, name, description
3. **Prize Pool** — Prize tiers (1st, 2nd, 3rd, special prizes) with amounts
4. **Timeline** — Key dates: registration, submission, judging, results
5. **Sponsors** — Tier-based logo layout (gold, silver, bronze)
6. **FAQ** — 4-5 common questions (use `<details>`)
7. **Register CTA** — Team size info, form or link
8. **Footer** — Social links, code of conduct

---

## Design Rules

- Countdown timer: 4 boxes (D/H/M/S), large numbers, live visual
- Prize amounts: prominent display, formatted with currency
- Track cards: icon + name + description, colored borders
- Sponsor logos: greyscale, grouped by tier
- Use DESIGN.md tokens
- All CSS inline
- Fully responsive

---

## Output

Single file: `index.html`

## Self-Check

- [ ] Countdown shows 4 units (days, hours, minutes, seconds)
- [ ] At least 3 prize tiers shown
- [ ] At least 3 hackathon tracks
- [ ] FAQ uses `<details>`/`<summary>`
- [ ] Mobile: countdown boxes shrink proportionally