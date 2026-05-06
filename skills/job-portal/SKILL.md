# Job Portal Skill

> Generates a job listing page or job detail page with role description, requirements, benefits, and apply CTA. Clean, professional, scannable.

## Metadata

**Name:** job-portal
**Description:** Job listing or job detail page with role description, requirements, benefits, and apply form.
**Trigger Keywords:** "job listing", "careers page", "job description", "hiring", "apply now", "job board"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `company_name` | string | ✓ | — |
| `role` | string | ✓ | — |
| `location` | string | ✓ | — |
| `type` | string | ✓ | "Full-time" |
| `salary_range` | string | — | — |
| `description` | string | ✓ | — |
| `requirements` | array | ✓ | [] |
| `benefits` | array | ✓ | [] |
| `department` | string | — | — |

---

## Required Sections

1. **Header** — Company logo + nav (Jobs, About, Blog) + "Post a Job"
2. **Job Hero** — Role title (H1), company name, location + type + salary chips, "Apply Now" button
3. **About the Role** — Description paragraphs
4. **Requirements** — Bullet list with check icons
5. **Benefits** — Grid of benefit cards with icons
6. **About the Company** — Brief company blurb
7. **Apply Section** — Form: name, email, resume upload (visual), cover letter, submit
8. **Footer** — Company links

---

## Design Rules

- Salary shown as a range with currency symbol — always visible
- Requirements: checkmark icon prefix for each item
- Benefits: icon + title + short description per card
- Apply form: visually show file upload area
- Use DESIGN.md tokens
- All CSS inline
- Fully responsive

---

## Output

Single file: `index.html`

## Self-Check

- [ ] Role title is H1 and prominent
- [ ] Location, type, and salary chips all visible in hero
- [ ] At least 5 requirements listed
- [ ] At least 4 benefits shown
- [ ] Apply form has resume upload visual element