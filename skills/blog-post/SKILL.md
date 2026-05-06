# Blog Post Skill

> Generates a long-form blog article page with article header, body content, author bio, and related articles. Clean editorial layout optimized for reading.

## Metadata

**Name:** blog-post
**Description:** Generate a blog article page with headline, body content, author bio, tags, and related articles.
**Trigger Keywords:** "blog post", "article", "blog article", "news article", "editorial", "writeup"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `title` | string | ✓ | — |
| `author` | string | ✓ | — |
| `author_role` | string | — | — |
| `author_image` | string | — | `https://i.pravatar.cc/60` |
| `publish_date` | string | ✓ | — |
| `read_time` | string | — | "5 min read" |
| `category` | string | ✓ | — |
| `tags` | array | — | [] |
| `content` | array | ✓ | — |

### Content block:
```typescript
{ type: "paragraph" | "heading" | "code" | "blockquote" | "list"; text: string; }
```

---

## Required Sections

1. **Article Header** — Category label, headline (H1), byline, date, read time, social share buttons
2. **Hero Image** — Full-width image with caption
3. **Article Body** — Structured content blocks with proper hierarchy
4. **Author Bio** — Avatar, name, role, short bio
5. **Tags** — List of topic tags
6. **Related Articles** — 2-3 cards linking to related posts
7. **Back to Blog** link

---

## Design Rules

- Article body max-width: 70ch (optimal reading line length)
- Centered layout
- H2 headings with generous top margin
- Code blocks: monospace font, dark background, horizontal scroll
- Blockquotes: left border accent, italic
- Use DESIGN.md tokens
- All CSS inline in `<style>` block
- No external JS

---

## Output

Single file: `index.html`

## Self-Check

- [ ] Article body is readable at 70ch max-width
- [ ] Author bio is present with avatar
- [ ] At least 2 related article cards
- [ ] Code blocks use `<pre>/<code>` with horizontal scroll
- [ ] Category label is visually distinct