# 05 — Slop test + responsive + a11y pass

Blocked by: 04
Blocks: 06

## Task
Jalankan Hallmark slop-test 58 gates pada hasil build (audit manual + Playwright): gates kunci — no gradient headline, no italic header, no card-in-card, no eyebrow-on-every-section, no invented metrics, no fake chrome, no transition-all, easing pakai token, focus ring instan ≥3:1, tabular-nums untuk tanggal di list, clickable text tidak wrap. Playwright screenshot 320/375/414/768/1280 → simpan ke `.hallmark/qa/`. Perbaiki semua FAIL.

## Acceptance
- 0 gate FAIL kritis/mayor; minor dicatat di `.hallmark/qa/report.md`.
- Screenshot 5 lebar tersimpan, no horizontal scroll, nav single-line.
- `prefers-reduced-motion` path: motion berubah jadi opacity crossfade (cek via emulate).
- Lighthouse-style a11y manual: lang=id, skip-link target ada, kontras body ≥4.5:1 (hitung OKLCH ink vs paper).
