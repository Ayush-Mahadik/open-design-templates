# Social Media Post Skill

> Generates scroll-stopping social media graphics for Instagram, LinkedIn, and Twitter/X. Optimized dimensions, bold text overlays, on-brand colors.

## Metadata

**Name:** social-media-post
**Description:** Generate social media post graphics for Instagram, LinkedIn, and X with bold typography and on-brand colors.
**Trigger Keywords:** "social post", "instagram post", "linkedin graphic", "twitter post", "social media graphic", "social card", "shareable image"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `platform` | string | ✓ | "instagram" |
| `message` | string | ✓ | — |
| `subtext` | string | — | — |
| `accent_color` | string | — | DESIGN.md accent |
| `include_brand_logo` | boolean | — | true |
| `dimensions` | string | — | platform default |

**Platforms:** `instagram` (1080×1080), `linkedin` (1200×627), `twitter` (1600×900), `instagram-story` (1080×1920)

---

## Required Sections

1. **Dimensions** — Canvas sized to platform spec
2. **Background** — Solid color or subtle gradient (no photos)
3. **Typography** — Bold headline (max 5 words), optional subtext
4. **Brand mark** — Logo or brand name in corner
5. **Platform indicator** — Small icon if relevant

---

## Design Rules

- All text must be legible when thumbnail-sized (test at 150px wide)
- Use bold sans-serif typography (Inter, Poppins, or Space Grotesk)
- Maximum 5 main words in headline
- No more than 2 colors used
- Keep logo to max 15% of canvas area
- Use DESIGN.md tokens — no invented colors
- All CSS inline
- Output: single self-contained HTML file

---

## Output

Single file: `index.html` (1080×1080 by default, configurable via `?platform=linkedin`)

## Self-Check

- [ ] Text is legible at thumbnail size (test: zoom to 150px)
- [ ] No more than 5 headline words
- [ ] Brand logo is visible but not dominant
- [ ] Uses platform-appropriate aspect ratio