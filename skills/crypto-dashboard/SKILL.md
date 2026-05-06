# Crypto Dashboard Skill

> Generates a cryptocurrency portfolio tracker or coin detail dashboard: price charts (visual), stats, holdings, and market data. Dark mode, data-dense.

## Metadata

**Name:** crypto-dashboard
**Description:** Crypto portfolio dashboard with price display, stats, holdings table, and market overview.
**Trigger Keywords:** "crypto dashboard", "trading dashboard", "crypto portfolio", "defi dashboard", "token page"

---

## Inputs & Parameters

| Parameter | Type | Required | Default |
|-----------|------|----------|---------|
| `coin_name` | string | ✓ | — |
| `coin_symbol` | string | ✓ | — |
| `price` | string | ✓ | — |
| `change_24h` | string | ✓ | — |
| `market_cap` | string | ✓ | — |
| `volume_24h` | string | ✓ | — |
| `holdings` | array | — | [] |

---

## Required Sections

1. **Coin Header** — Name, symbol, price (large), 24h change (colored percentage + arrow)
2. **Stats Row** — Market cap, 24h volume, circulating supply, ATH
3. **Price Chart** — Visual placeholder (SVG or CSS art showing price trend)
4. **Holdings Table** — Asset, amount, value, allocation %
5. **Market Overview** — 4-6 related coins with prices
6. **Trade CTA** — Buy/Sell buttons linking to exchanges

---

## Design Rules

- Price: large monospace number, formatted with commas/lakhs
- 24h change: green with ↑ for positive, red with ↓ for negative
- Table: alternating row backgrounds, monospace numbers
- Chart: SVG area chart placeholder (CSS-only, no JS)
- Use dark-tech or dashboard-pro tokens
- All CSS inline
- Fully responsive

---

## Output

Single file: `index.html`

## Self-Check

- [ ] Price is the dominant number on the page
- [ ] 24h change shows both color and arrow direction
- [ ] At least 3 stats in the stats row
- [ ] Holdings table has 4+ rows
- [ ] Mobile: table scrolls horizontally if needed