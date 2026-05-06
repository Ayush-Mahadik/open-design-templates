# EdTech Course Skill

> Category: Education
> Generates a course landing page with curriculum breakdown, instructor bio, student reviews, and enrollment CTA. Inspired by the conversion-first layout of BYJU'S and Unacademy course pages.

## Metadata

**Name:** edtech-course
**Description:** Course landing page with curriculum, instructor bio, reviews, and enrollment CTA.
**Trigger Keywords:** "course landing", "edtech page", "class landing", "online course", "tutorial page", "coaching landing"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `course_title` | string | ✓ | — |
| `tagline` | string | ✓ | — |
| `price` | string | ✓ | — |
| `original_price` | string | — | — |
| `instructor_name` | string | ✓ | — |
| `instructor_bio` | string | ✓ | — |
| `instructor_image` | string | — | `https://i.pravatar.cc/80` |
| `syllabus` | array | ✓ | — |
| `total_lectures` | number | — | 30 |
| `total_hours` | number | — | 20 |
| `rating` | number | — | 4.7 |
| `student_count` | string | — | "1,000+" |

### Syllabus item:
```typescript
{ module: string; lessons: string[] }
```

---

## Required Sections (in order)

1. **Navigation** — Logo + "Enroll Now" sticky CTA button
2. **Hero** — Course title, tagline, price (with original price strikethrough if present), rating stars, student count, "Enroll Now" + "View Curriculum" buttons, course thumbnail
3. **What You'll Learn** — Grid of 4-6 learning outcomes with check icons
4. **Curriculum** — Accordion-style module breakdown, each module lists its lessons
5. **Instructor** — Photo, name, bio, credentials, "View Profile" link
6. **Reviews** — 3 sample reviews with stars, name, and review text
7. **Enroll CTA** — Price reminder + prominent enrollment button
8. **FAQ** — 3-4 common questions with toggle answers
9. **Footer** — Links, copyright

---

## Design Rules

- Warm card backgrounds (`#FFF8F0` or DESIGN.md surface token)
- Red accent (`#E23744`) for primary CTAs and pricing
- Show original price struck through in red when discount is active
- Rating stars: filled = `#F39D01`, empty = `#E5E7EB`
- Student count formatted with `+` suffix (e.g., "10,000+ students")
- No external JS — FAQ uses `<details>`/`<summary>` for toggling
- All CSS inline in `<style>` block

---

## Output

Single file: `index.html` (self-contained)

## Self-Check

- [ ] Price shows discount if original_price is provided
- [ ] At least 3 modules in curriculum
- [ ] Rating shown as both stars and number
- [ ] FAQ uses native `<details>` elements
- [ ] CTA button appears in sticky nav on scroll
- [ ] Mobile: curriculum modules stack vertically