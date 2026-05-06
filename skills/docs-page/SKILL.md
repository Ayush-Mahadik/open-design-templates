# Docs Page Skill

> Generates a clean documentation page with sidebar navigation, content sections, code blocks, and a sticky header. Optimized for developer documentation and API references.

## Metadata

**Name:** docs-page
**Description:** Generate a documentation page with sidebar nav, content sections, and code examples.
**Trigger Keywords:** "docs", "documentation", "api docs", "reference", "guide", "manual", "help page"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `product_name` | string | ✓ | — |
| `product_version` | string | — | "v1.0" |
| `nav_items` | array | ✓ | — |
| `content_sections` | array | ✓ | — |

### Nav item:
```typescript
{ title: string; items: { label: string; url?: string }[] }
```

### Content section:
```typescript
{ title: string; content: string; code?: { lang: string; snippet: string }[] }
```

---

## Required Sections

1. **Top Navigation** — Product name, version badge, search bar, GitHub link
2. **Sidebar** — Collapsible nav groups, active item highlighted
3. **Main Content** — Section title, prose description, optional code blocks, optional callout boxes
4. **On-this-page** — Right-side sticky TOC (desktop only)
5. **Footer Nav** — Previous / Next page navigation

---

## Design Rules

- Sidebar fixed on left, 260px wide, full viewport height
- Main content: max-width 800px, scrollable
- On-this-page TOC: fixed right, shows H2 headings
- Code blocks: dark background (`#1E1E1E`), monospace, copy button (visual)
- Callout boxes: info (blue), warning (amber), danger (red)
- Active nav item: left border accent + background tint
- Use DESIGN.md tokens
- All CSS inline in `<style>` block
- Mobile: sidebar collapses to hamburger menu

---

## Output

Single file: `index.html`

## Self-Check

- [ ] Sidebar shows at least 2 nav groups with multiple items
- [ ] At least 2 code blocks with language label
- [ ] Callout boxes for info/warning/danger
- [ ] On-this-page TOC visible on desktop
- [ ] Mobile: sidebar accessible via hamburger
- [ ] Code blocks have horizontal scroll