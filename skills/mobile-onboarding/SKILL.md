# Mobile Onboarding Skill

> Generates a mobile app onboarding flow: 3-5 screens with illustrations, feature highlights, and CTA. Step indicator, swipe or tap to advance.

## Metadata

**Name:** mobile-onboarding
**Description:** Mobile app onboarding screens with feature highlights, step indicators, and CTA.
**Trigger Keywords:** "onboarding", "app intro", "first-time user", "mobile onboarding", "app walkthrough", "welcome screens"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `app_name` | string | ✓ | — |
| `app_tagline` | string | ✓ | — |
| `screens` | array | ✓ | — |

### Screen:
```typescript
{ title: string; description: string; icon_label: string }
```

---

## Required Sections

1. **App Logo** — Top of screen, centered
2. **Step Indicator** — Dots row (filled = current, outline = remaining)
3. **Illustration Area** — CSS/SVG illustration placeholder, centered
4. **Title** — Feature name (large, centered)
5. **Description** — 1-2 sentence explanation
6. **Navigation Row** — "Skip" (left) + "Next" or "Get Started" (right)
7. **Login Prompt** — "Already have an account? Sign in" (last screen)

---

## Design Rules

- Mobile-first: max-width 390px, centered in viewport
- Step dots: filled circle = current, hollow = future
- Illustration: CSS art placeholder showing a feature concept
- CTA button: full-width or right-aligned pill button
- "Skip" in muted text
- Use DESIGN.md tokens
- All CSS inline
- Dark mode compatible

---

## Output

Single file: `index.html` (shows all screens stacked or via anchor links)

## Self-Check

- [ ] At least 3 onboarding screens
- [ ] Step indicator dots are visible
- [ ] Skip and Next buttons present
- [ ] "Get Started" appears on last screen
- [ ] Mobile-width canvas (max 390px)