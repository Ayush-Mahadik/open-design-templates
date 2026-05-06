# Email Signup Skill

> Generates a high-conversion email capture landing page. Hero section, compelling copy, email input with submit, social proof, and privacy reassurance. Built for newsletter growth, waitlists, and product launches.

## Metadata

**Name:** email-signup
**Description:** Generate an email capture/landing page with hero, social proof, and privacy assurance.
**Trigger Keywords:** "newsletter", "subscribe", "email signup", "waitlist", "get notified", "join list", "landing page"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `product_name` | string | ✓ | — |
| `tagline` | string | ✓ | — |
| `value_proposition` | string | ✓ | — |
| `bullet_points` | array | — | [] |
| `social_proof_text` | string | — | "Join thousands of subscribers" |
| `subscriber_count` | string | — | "10,000+" |
| `privacy_note` | string | — | "No spam. Unsubscribe anytime." |

---

## Required Sections

1. **Hero** — Product name, tagline, value prop, email input + button
2. **What You'll Get** — 3-4 bullet points with check icons
3. **Social Proof** — Subscriber count (large number), optional logo strip
4. **Sample Content Preview** — "Latest issue" teaser (title + excerpt)
5. **Footer Note** — Privacy reassurance below the form

---

## Design Rules

- Single-purpose page — no nav links, no distractions
- Email input: large, prominent, `type="email"`, `required`
- CTA button: use DESIGN.md accent color, large padding
- Social proof count: large display font
- Background: clean, no visual clutter
- Use DESIGN.md tokens
- All CSS inline in `<style>` block
- No external JS (form uses `action` attribute for newsletter provider placeholder)
- Fully responsive

---

## Output

Single file: `index.html`

## Self-Check

- [ ] Email input is `type="email"` and `required`
- [ ] CTA button is prominent (large, accent-colored)
- [ ] Privacy note present below the form
- [ ] At least 3 bullet points
- [ ] Social proof number shown
- [ ] No navigation links on the page (single purpose)