# 03 — Content collection jurnal + seed articles

Blocked by: 02
Blocks: 04, 05

## Task
`src/content/config.ts` → collection `jurnal` (schema: title, description, pubDate, draft, tags). Tulis 3 artikel seed Bahasa Indonesia (`draft: true`): (a) AI untuk operasional UMKM tanpa ribet, (b) 3 sistem AI untuk kerja harian, (c) anatomy prompt yang baik. Masing-masing 600-900 kata, voice peer-level, no hype. Util `src/lib/journal.ts`: sortDesc, formatDateID (Intl 'id-ID'), isLive (filter draft saat build prod; dev tampil semua dengan marker).

## Acceptance
- `npm run build` hanya mem-publish artikel non-draft (seed draft → index jurnal kosong di prod, tampil di dev).
- Unit test (vitest): formatDateID("2026-08-31") → "31 Agustus 2026"; sortDesc urut benar; isLive filter benar.
- Schema violation → build error (test: file tanpa title gagal validasi).
