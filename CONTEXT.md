# CONTEXT — PPAI Website

## What this is
Situs perusahaan PPAI (Pijar Pintar AI): content hub + blog untuk audiens Indonesia (UMKM & startup yang baru kenal AI). Static-first, Astro, deploy Cloudflare Pages.

Repos & produk terkait (JANGAN digabung):
- PromptAura — app terpisah: https://prompt-aura.ppai.web.id (repo prompt-aura monorepo)
- KIRIM — app terpisah: https://kirim.ppai.web.id (repo send-clone)
- Situs ini = brand + jurnal + layanan + karya. BUKAN app.

## Audience & voice
- Audiens: UMKM & founder startup Indonesia, baru mulai pakai AI, non-teknis.
- Bahasa: Indonesia formal-netral (bukan slang). Istilah teknis boleh English.
- Voice: langsung, peer-level, tanpa hype. Kata terlarang: leverage, synergy, unlock, "revolusi". Tanpa emoji di UI.
- Brand line (footer): "Build more. Work less. Stay human."

## Brand
- Nama: PPAI (all-caps). Legal/footer: Pijar Pintar AI.
- IG: @pijarpintarai · Email: hello@ppai.web.id
- Situs ini memakai tema gelap (Hallmark Aurora) — keputusan eksplisit Hanif 2026-08-31, menggantikan palet ember/sand lama untuk web. Produk lain (carousel IG) tetap pakai palet lama sampai brand system di-update.

## Design system (LOCKED — Hallmark Aurora)
- Genre: atmospheric. Macrostructure: Bento Grid. Nav: N5 floating pill. Footer: Ft5 statement.
- Token: `src/styles/tokens.css` — SATU-SATUNYA sumber warna/font. Tidak ada warna inline.
- Paper: oklch(11% 0.025 200) gelap-cyan; accent cyan oklch(72% 0.170 200); secondary teal oklch(64% 0.150 175).
- Font: Geist (display), Sentient (body serif), Geist Mono (label/mono). 2+1 rule.
- Konten di kartu elevasi (paper-2/paper-3), bukan hairline-on-paper.
- Motion: fade only, transform+opacity saja, prefers-reduced-motion wajib.
- No invented metrics — angka/stats hanya jika real & terverifikasi. Placeholder "—" kalau belum ada.

## Domain
- Target: root ppai.web.id (perlu DNS record; belum ada). Sementara: ppai-website.pages.dev.

## Tracker
- Umbrella: Vikunja #32 (project 🤖 PPAI).
- Tickets build: `.scratch/ppai-website-v1/issues/` (local markdown). Lihat docs/agents/issue-tracker.md.

## ADRs
- Lihat docs/adr/.
