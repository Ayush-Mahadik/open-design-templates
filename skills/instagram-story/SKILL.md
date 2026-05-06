# Instagram Story Skill

> Generates vertical Instagram story-format graphics with bold typography, interactive stickers, and swipe-up CTAs. 1080×1920 optimized.

## Metadata

**Name:** instagram-story
**Description:** Generate Instagram story format graphics (1080×1920) with bold headlines, stickers, and CTA overlays.
**Trigger Keywords:** "instagram story", "story graphic", "reels cover", "story template", "vertical post"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `headline` | string | ✓ | — |
| `subtext` | string | — | — |
| `cta_text` | string | — | "Swipe up" |
| `theme` | string | — | "bold" |

**Themes:** `bold` (type-heavy), `gradient` (gradient bg + text), `product` (image + overlay), `quote` (centered quote)

---

## Required Sections

1. **Canvas** — 1080×1920, Instagram story ratio
2. **Background** — Solid, gradient, or image with overlay
3. **Headline** — 48-72px, bold, centered or left-aligned
4. **Subtext** — 24px, muted
5. **CTA** — "Swipe up" or custom, bottom third of canvas
6. **Brand watermark** — Small logo, top-left corner

---

## Design Rules

- Text in upper 60% of canvas (below is for UI elements)
- CTA: minimum 32px, white text, bottom 20% of canvas
- Use Instagram-standard safe margins (108px each side)
- For gradient backgrounds: use 2-color CSS gradient
- All CSS inline
- Output: self-contained HTML, 1080×1920 viewport

---

## Output

Single file: `index.html` (1080×1920)

## Self-Check

- [ ] Text doesn't overlap Instagram UI elements (bottom 15%)
- [ ] CTA visible in bottom 20% of canvas
- [ ] Headline in upper 60% of canvas
- [ ] Works on dark mode and light mode backgrounds