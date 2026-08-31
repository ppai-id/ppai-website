# 04 — Halaman: Beranda bento + Jurnal index + Artikel + Tentang + Kontak

Blocked by: 02, 03
Blocks: 05

## Task
1. `/` — hero fixed-height (headline pendek ≤7 kata + sub 1 kalimat + CTA chip outline) lalu bento grid 7 tiles: 1 hero-tile 2x2 (Jurnal/tema), 1 tile 2x1 (layanan), 1 tile 1x2 (PromptAura link keluar), 1 tile 1x1 (KIRIM), 3 tile 1x1 (IG, Tentang, Kontak). Copy nyata, no invented stats. Tile-CTA = typographic link "Buka →".
2. `/jurnal` — daftar artikel: judul (font-display), tanggal ID, deskripsi; grid 1 kolom mobile / 3 kolom desktop; kartu elevasi paper-2.
3. `/jurnal/[slug]` — layout baca: max-width 65ch (measure), Sentient body, h2/h3 scale, metadata tanggal+tags.
4. `/tentang` — cerita singkat PPAI (apa/untuk siapa/nilai), founder Hanif 1 paragraf, tanpa foto fake.
5. `/kontak` — email hello@ppai.web.id (copy-to-clipboard + mailto), IG @pijarpintarai, WA +6282245474959 (tarot line? NO — cek dulu; pakai email+IG saja di v1 kecuali Hanif kasih nomor bisnis).

## Acceptance
- Build menghasilkan 5 route + artikel non-draft.
- Tidak ada horizontal scroll di 320/375/414/768 (Playwright assert scrollWidth ≤ innerWidth).
- Grid pakai `minmax(0,1fr)` untuk track bergambar/kartu.
- Semua warna via var() token.
- Heading tidak italic; tidak ada eyebrow numbering.
- Unit test util sort/format dipakai di index; integration: dist berisi `jurnal/index.html` + file artikel live.
