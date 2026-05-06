# Event Landing Skill

> Generates a high-conversion event landing page: hero with date/location, speaker lineup, schedule, and registration CTA. Works for conferences, hackathons, meetups, and webinars.

## Metadata

**Name:** event-landing
**Description:** Event landing page with hero, speaker lineup, schedule, and registration CTA.
**Trigger Keywords:** "event page", "conference landing", "hackathon page", "meetup", "webinar", "event registration"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `event_name` | string | ✓ | — |
| `tagline` | string | ✓ | — |
| `event_date` | string | ✓ | — |
| `event_location` | string | ✓ | — |
| `event_type` | string | ✓ | "Conference" |
| `speakers` | array | — | [] |
| `schedule_items` | array | — | [] |
| `registration_deadline` | string | — | — |

---

## Required Sections

1. **Navigation** — Logo + event name + "Register" CTA
2. **Hero** — Event name, tagline, date + location badges, countdown timer (visual), primary CTA
3. **About** — What, why, who — 2-3 short paragraphs
4. **Speakers** — Grid of speaker cards (name, role, company, avatar)
5. **Schedule** — Timeline/list of sessions with times and topics
6. **Sponsors** — Logo strip (greyscale)
7. **Registration CTA** — Form or button, deadline reminder
8. **Footer** — Social links, contact, legal

---

## Design Rules

- Date/location shown as badge chips (both should be immediately visible)
- Countdown timer: static visual showing days/hours/minutes to event
- Speaker avatars: `https://i.pravatar.cc/80?img=N`
- Registration form: name, email, ticket type (if applicable)
- Use DESIGN.md tokens
- All CSS inline
- Fully responsive

---

## Output

Single file: `index.html`

## Self-Check

- [ ] Date and location are immediately visible in hero
- [ ] At least 3 speakers shown
- [ ] Schedule has at least 4 time slots
- [ ] Registration CTA is prominent and accessible
- [ ] Mobile: single column, countdown visible