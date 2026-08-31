# Spec — PPAI Website v1

Umbrella: Vikunja #32. Sumber keputusan: grill session 2026-08-13 + instruksi 2026-08-31.

## 1. Tujuan
Content hub + blog PPAI untuk SEO & authority. Audiens: UMKM & founder startup Indonesia baru kenal AI. Dua tindakan utama: (1) baca artikel, (2) hubungi (email/IG/WA).

## 2. Scope v1 (5 halaman)
1. **Beranda** `/` — hero + bento grid (layanan, produk, artikel terbaru, tentang).
2. **Jurnal (blog index)** `/jurnal` — daftar artikel.
3. **Artikel** `/jurnal/[slug]` — konten MD, typography panjang.
4. **Tentang** `/tentang` — cerita, nilai, founder, kontak.
5. **Kontak** `/kontak` — email, IG, WA + form mailto sederhana (v1; form backend v2).

Non-goals v1: CMS admin, newsletter backend, i18n EN, search, analytics custom.

## 3. Stack
- Astro 5 static (SSG penuh). Zero JS framework; vanilla `<script>` minimal.
- Markdown content collection (`src/content/journal/`).
- Styling: vanilla CSS + token system `src/styles/tokens.css` (Hallmark Aurora).
- Deploy: Cloudflare Pages (git integration, build `npm run build`, output `dist/`).

## 4. Design (Hallmark — LOCKED)
- Genre atmospheric · Macrostructure Bento Grid · Nav N5 floating pill · Footer Ft5 statement.
- Tema Aurora: paper gelap oklch(11% 0.025 200), accent cyan oklch(72% 0.170 200), secondary teal oklch(64% 0.150 175).
- Geist display / Sentient body / Geist Mono label.
- Aturan keras: warna via token only; tidak ada gradient text; tidak ada italic heading; tidak ada fake chrome; tidak ada angka/stat rekaan; dua radial bloom max, statis; fade-in only; :focus-visible ring kontras ≥3:1; responsive 320/375/414/768 verified; no horizontal scroll.
- Bento knobs: tiles=7 (1 hero 2x2 + 2x1 + 1x2 + 4x1), spans=irregular, accent=corner-only.

## 5. Struktur konten v1
- 3 artikel seed (draft Hanif review sebelum publish — tulis di file, tandai `draft: true`).
  Topik: (a) mulai pakai AI untuk UMKM tanpa ribet, (b) 3 sistem AI untuk operasional harian, (c) prompt yang baik itu seperti apa.
- Semua copy UI Bahasa Indonesia. Label navigasi: Beranda, Jurnal, Tentang, Kontak.

## 6. Testing & QA
- Unit: fungsi murni (util slug, format tanggal ID, sort artikel) — vitest.
- Integration: `npm run build` hijau; setiap route menghasilkan HTML (assert file exist di dist).
- Visual: Playwright screenshot 320/375/414/768/1280 — no horizontal scroll, nav tidak wrap 2 baris.
- A11y: kontras token ≥4.5:1 body, focus ring terlihat, skip-link, lang="id".

## 7. Deploy
- CF Pages project `ppai-website`, prod branch `main`. Domain: `ppai-website.pages.dev` dulu; custom domain ppai.web.id menyusul (butuh akses DNS).

## 8. Tickets
Lihat `.scratch/ppai-website-v1/issues/01..06` — urutan blocker-first.
