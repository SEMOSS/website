# SEMOSS - Design System

## Visual Direction
Technical editorial precision for open-source enterprise infrastructure. A light canvas with ink-dark text, the SEMOSS blue as the single accent, hairline structural rules, full-bleed pastel color fields to separate sections, and real interactive technical artifacts (SVG diagrams, pipelines, a Sankey) instead of stock imagery.

## Color Tokens (src/index.css)
- `--canvas`: `#fafbfd` (page background)
- `--surface`: `#ffffff`, `--surface-subtle`: `#f4f6f9`, `--surface-muted`: `#ebf0f6`
- `--ink`: `#0f172a` (primary text), `--ink-secondary`: `#475569`, `--ink-muted`: `#64748b`
- `--line`: `#e2e8f0`, `--line-strong`: `#cbd5e1` (hairline rules)
- `--brand`: `#1d7bf2`, `--brand-hover`: `#1565d8`, `--brand-soft`: `#eff6ff`
- `--dark-bg`: `#0b1120`, `--dark-surface`: `#131c31`, `--dark-line`: `#243047` (dark panels such as code blocks)
- `--ok`: `#047857`, `--ok-soft`: `#ecfdf5`, `--ok-line`: `#a7f3d0` (policy pass / active status)
- Editorial color fields: sky (`#e3effe` / `#bed6f6`), stone (`#f3eee6` / `#dfd6c7`), sage (`#dff2e9` / `#b3dec9`)
- Logo mark uses the official SEMOSS blue `#40a0ff`.

## Typography
- **Display** (headings): Manrope 500/600, tight tracking (-0.03em to -0.035em)
- **Body**: DM Sans 400/500/600
- **Code and data**: JetBrains Mono 400/500, used for code, CLI commands, and tabular metrics (`tabular-nums`)

## Structural Rules
- No gradient text, no decorative grid-line backgrounds, no floating blur blobs.
- No lazy equal-card grids or nested cards; prefer hairline tables, ruled ledgers, and split interactive inspectors.
- Visible keyboard focus rings, custom selection styling, and `prefers-reduced-motion` guards.
