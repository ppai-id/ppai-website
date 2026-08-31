# 02 — Layout: nav N5 pill + footer Ft5 statement + blooms

Blocked by: 01
Blocks: 03, 04, 05

## Task
Buat `src/layouts/Base.astro`: `<html lang="id">`, meta viewport, dua radial bloom statis (cyan ~25% kiri-atas, teal ~20% kanan-bawah, fixed, no animation), skip-link, nav N5 floating pill (wordmark PPAI, link: Beranda/Jurnal/Tentang/Kontak, CTA "Hubungi" pill accent — collapse jadi tombol menu di <40rem), footer Ft5 statement ("Build more. Work less. Stay human." + wordmark + © + IG/email kecil), font links (Geist, Sentient, Geist Mono via Fontshare/Google).

## Acceptance
- Nav pill terlihat detached, content-sized, blur backdrop, ≤720px lebar.
- Link nav `white-space: nowrap`; di 320px tidak ada link yang wrap 2 baris (menu mobile jalan).
- Footer statement memakai font-display, max-width ~28ch.
- Bloom pakai color-mix dari token, bukan literal baru.
- Unit test: util `cx()`/active-link logic (jika diekstrak) hijau.
- Build hijau.
