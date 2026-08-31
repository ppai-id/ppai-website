# 01 — Scaffold Astro + tokens Aurora

Blocked by: —
Blocks: 02, 03, 04, 05, 06

## Task
Init Astro 5 project (minimal template, no integrations) di repo root. Install vitest. Tambah `src/styles/tokens.css` berisi token Aurora lengkap (warna, font, space 4pt, text scale, easing, radius) + base layer (reset, body bg blooms, focus-visible). Import tokens di layout global.

## Acceptance
- `npm run build` hijau, menghasilkan `dist/index.html` placeholder.
- `npm test` hijau (1 smoke test: tokens.css berisi `--color-accent` dan `--font-display`).
- `tokens.css` = satu-satunya sumber warna/font; base.css tidak berisi nilai warna literal selain via var().
- html+body `overflow-x: clip`.
