# Podcast Landing Skill

> Generates a podcast landing page with episode list, show notes, subscribe buttons, and host bios. Built for podcasters who want a conversion-optimized web presence.

## Metadata

**Name:** podcast-landing
**Description:** Podcast landing page with latest episodes, show description, host bios, and subscribe buttons.
**Trigger Keywords:** "podcast", "podcast page", "show notes", "episode list", "subscribe", "audio landing"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `podcast_name` | string | ✓ | — |
| `tagline` | string | ✓ | — |
| `description` | string | ✓ | — |
| `hosts` | array | ✓ | [] |
| `episodes` | array | ✓ | [] |
| `spotify_url` | string | — | — |
| `apple_url` | string | — | — |
| `youtube_url` | string | — | — |

---

## Required Sections

1. **Hero** — Podcast name (large), tagline, cover art (square, 300px), subscribe buttons row
2. **About** — Description paragraphs + genre/category tags
3. **Latest Episodes** — List of 3-5 episodes: number, title, date, duration, short description
4. **Hosts** — 2-column grid: host photo, name, role, bio
5. **Subscribe Section** — All platform links with branded icons
6. **Footer** — Copyright, social links

---

## Design Rules

- Subscribe buttons: Spotify green, Apple purple, YouTube red — use platform brand colors
- Episode list: clean vertical list with episode number badge, title, date, duration
- Episode number badge: accent color chip
- Host photos: circular, `https://i.pravatar.cc/80?img=N`
- Use DESIGN.md tokens
- All CSS inline
- Fully responsive

---

## Output

Single file: `index.html`

## Self-Check

- [ ] At least 3 latest episodes shown with all metadata
- [ ] Subscribe buttons use platform brand colors
- [ ] At least 2 hosts shown
- [ ] Episode list is scannable (visible episode number + title + duration)
- [ ] Mobile: episode list stacks cleanly