# Appointment Booking Skill

> Category: Services
> Generates a service appointment booking UI: service selector, calendar, time slot picker, contact form, and confirmation screen. Works for salons, clinics, consultants, and tutors.

## Metadata

**Name:** appointment-booking
**Description:** Service booking UI with calendar, time slots, contact form, and confirmation flow.
**Trigger Keywords:** "booking", "appointment", "schedule", "reserve", "book a slot", "service booking", "calendar booking"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `business_name` | string | ✓ | — |
| `business_type` | string | ✓ | — |
| `services` | array | ✓ | — |
| `address` | string | — | — |
| `phone` | string | — | — |
| `operating_days` | array | — | ["Mon","Tue","Wed","Thu","Fri","Sat"] |
| `operating_hours` | string | — | "9:00 AM - 6:00 PM" |

### Service:
```typescript
{ name: string; duration: string; price: string; description?: string }
```

---

## Required Sections (in order)

1. **Header** — Business name, tagline, contact number
2. **Service Selector** — List of services with name, duration, price; clickable cards that highlight selected service
3. **Date Picker** — Calendar grid showing the current month; past dates greyed out; non-operating days greyed out
4. **Time Slot Picker** — Grid of available time slots (e.g., "9:00 AM", "10:00 AM"); unavailable slots shown as greyed out
5. **Contact Form** — Name, phone, email, notes (optional), Submit button
6. **Confirmation** — Summary of booking: service, date, time, contact details, "Add to Calendar" link

---

## Design Rules

- Single-page, all sections stacked vertically
- Selected service highlighted with accent border and background tint
- Calendar: simple grid, current date highlighted, selected date in accent color
- Time slots: 3-column grid, selected slot in accent fill
- Confirmation screen replaces the form (show/hide via CSS, no JS required — use `:target` or `<details>`)
- No external JS or CSS dependencies
- All CSS inline in `<style>` block
- Use DESIGN.md tokens — no invented colors
- Fully responsive

---

## Calendar Implementation Notes

Generate a simple HTML calendar grid (7 columns x 5-6 rows). No JS needed — hard-code to show the current month's layout. Use `<a>` tags for dates. Past dates get `opacity: 0.4`.

For time slots, use a grid of `<button>` elements styled as time chips.

---

## Output

Single file: `index.html` (self-contained)

## Self-Check

- [ ] At least 4 services listed
- [ ] Calendar shows a recognizable month layout
- [ ] At least 6 time slots per day shown
- [ ] Contact form has all required fields
- [ ] Booking summary shows service, date, time, and contact
- [ ] Mobile: single column, slots wrap naturally