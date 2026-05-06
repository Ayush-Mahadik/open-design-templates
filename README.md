# Open Design Templates

> Ready-to-use design systems, skills, and templates for [nexu-io/open-design](https://github.com/nexu-io/open-design). One-click installation for Indian market, startup, and enterprise design artifacts.

**Repository**: [Ayush-Mahadik/open-design-templates](https://github.com/Ayush-Mahadik/open-design-templates)
**npm**: [open-design-templates](https://www.npmjs.com/package/open-design-templates)
**Stars**: Open Design has 28.5k stars — this templates repo extends it with curated market-specific design systems and skills.
**License**: MIT

---

## 🚀 Quick Installation

```bash
# One-click: install ALL design systems and skills
npx open-design-templates@latest --all --yes

# Install a specific design system
npx open-design-templates@latest --design-system fintech-india --yes

# Install multiple
npx open-design-templates@latest --design-system indian-startup --design-system swiggy --skill startup-landing --yes

# List everything available
npx open-design-templates@latest --list
```

**Or install globally:**
```bash
npm install -g open-design-templates
od-templates --all
```

---

## What You Get

### 📦 Design Systems (8 included)

Custom design systems not in the default Open Design bundle. Each is a complete `DESIGN.md` that Open Design reads as a design collaborator.

| Design System | Category | Tags |
|--------------|----------|------|
| `indian-startup` | Indian Market | startup, bold, indigo-amber |
| `fintech-india` | Fintech | payments, UPI, trust-green |
| `edtech-india` | EdTech | education, BYJU'S-inspired, vibrant |
| `swiggy` | Food & Delivery | food, orange, warm |
| `airtel` | Telecom | corporate, red-white |
| `gov-in` | Government | accessible, Ashoka-blue, formal |
| `portfolio-pro` | Personal | minimal, serif, dark-mode-first |
| `saas-launchpad` | SaaS | Stripe-inspired, purple, B2B |

### 🎨 Skills (5 included)

Custom skills extending Open Design's 31 built-in skills.

| Skill | Generates |
|-------|-----------|
| `portfolio-site` | Professional portfolio with hero, project grid, about, contact |
| `startup-landing` | High-conversion SaaS landing page |
| `edtech-course` | Course landing with curriculum, instructor, reviews |
| `restaurant-menu` | Restaurant menu with categories, dishes, dietary tags |
| `appointment-booking` | Service booking UI with calendar and time slots |

---

## Why This Exists

Open Design ships with 72 product design systems and 31 skills. This repo adds market-specific design systems (Indian brands, regional aesthetics) and purpose-built skills that make it faster to generate production-ready artifacts.

Think of it as a "design system pack" and "skill pack" for Open Design.

---

## 📂 How It Works

Open Design reads design systems from its `design-systems/` directory and skills from its `skills/` directory. This tool copies the right files to the right places automatically.

```
open-design-templates/
├── design-systems/   ← copied to your Open Design design-systems/
│   ├── indian-startup/
│   ├── fintech-india/
│   └── ...
├── skills/          ← copied to your Open Design skills/
│   ├── portfolio-site/
│   ├── startup-landing/
│   └── ...
└── bin/
    └── od-templates.js   ← the CLI tool
```

After install, restart Open Design and select your new design system from the top-bar dropdown, or trigger a skill by asking for it in the prompt.

---

## 🎯 Design Systems Deep Dive

### Indian Startup (`indian-startup`)
Bold indigo + amber on a violet-tinted white canvas. Noto Sans as body font. Inspired by the visual confidence of Zomato and Razorpay. Works for any Indian startup from Series A to pre-seed.

**Accent colors:** `#4F46E5` (indigo) + `#F59E0B` (amber)

---

### Indian Fintech (`fintech-india`)
Paytm/PhonePe-inspired. Trust-first: green on white. UPI-blue (`#1A3B6B`) for dark sections. Tabular numerals for financial figures. Built to feel as trustworthy as a bank.

**Accent color:** `#00D09C` (PhonePe green)

---

### EdTech India (`edtech-india`)
BYJU'S/Unacademy energy. BYJU'S red (`#E23744`) dominates CTAs. Warm parchment cards. Progress bars everywhere. Built for a ₹499/month subscription product.

**Accent colors:** `#E23744` (red) + `#F4A261` (warm orange) + `#2A9D8F` (teal progress)

---

### Swiggy Food Delivery (`swiggy`)
Orange warmth meets clean hierarchy. The `#FC8019` brand orange anchors every CTA. Food photography is the UI — no decorative gradients. Restaurant cards with shadow and hover lift.

**Accent color:** `#FC8019` (Swiggy orange)

---

### Airtel Telecom (`airtel`)
Corporate confidence. Airtel red (`#D6252B`) as the sole brand color on white. Network-green status indicators. Works for both postpaid plan pages and network status dashboards.

**Accent color:** `#D6252B` (Airtel red)

---

### Government India (`gov-in`)
The visual language ofindia.gov.in and DigiLocker. Ashoka Blue (`#1A4496`) on white. WCAG AA accessibility by design. Noto Sans Devanagari for Hindi support. Formal, trustworthy, functional.

**Accent color:** `#1A4496` (Ashoka Blue)

---

### Portfolio Pro (`portfolio-pro`)
Dark mode first. Newsreader serif for all type — the typography hierarchy IS the design. Single-column centered layout. No illustrations. No decorative elements. Restrained and confident.

**Font:** Newsreader serif + Inter fallback

---

### SaaS Launchpad (`saas-launchpad`)
Stripe-grade B2B SaaS landing. Purple gradient hero (`#7C3AED`), clean white body, 8-section conversion flow. The system that closes enterprise deals.

**Accent color:** `#7C3AED` (Stripe purple)

---

## 🔧 Setup & Configuration

Open Design auto-detects its directories. If yours is in a custom location, set:

```bash
export OD_HOME=/path/to/your/open-design
```

Then run the installer normally.

---

## 📖 Resources

| Resource | Link |
|----------|------|
| **Open Design** | [nexu-io/open-design](https://github.com/nexu-io/open-design) |
| **Open Design Docs** | [open-design/docs/spec.md](https://github.com/nexu-io/open-design/blob/main/docs/spec.md) |
| **Skills Protocol** | [open-design/skills-protocol.md](https://github.com/nexu-io/open-design/blob/main/skills-protocol.md) |
| **Design System Spec** | [DESIGN.md Format](https://github.com/nexu-io/open-design/blob/main/docs/spec.md) |

---

## Contributing

PRs welcome! To add a new design system:

1. Create a folder in `design-systems/your-system-name/`
2. Add a `DESIGN.md` file following [the Open Design spec](https://github.com/nexu-io/open-design/blob/main/docs/spec.md)
3. Add an entry to `manifest.json` under `designSystems`
4. Run `npm run build` to regenerate `registry.json`
5. Open a PR

To add a new skill:

1. Create a folder in `skills/your-skill-name/`
2. Add a `SKILL.md` file following [the skills protocol](https://github.com/nexu-io/open-design/blob/main/skills-protocol.md)
3. Add an entry to `manifest.json` under `skills`
4. Open a PR

---

## Claude for Open Source

This project was built to contribute to the open-source ecosystem around AI design tools. If Open Design helps you ship faster, consider contributing back a design system or skill you wish existed.

---

**Attribution:** Design systems are aesthetic *inspirations* — none are official brand assets. All `DESIGN.md` files follow the [DESIGN.md spec](https://github.com/nexu-io/open-design/blob/main/docs/spec.md) by [nexu-io/open-design](https://github.com/nexu-io/open-design).