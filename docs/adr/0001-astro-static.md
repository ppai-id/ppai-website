# ADR-0001 — Astro static, tanpa JS framework

Status: accepted (2026-08-31)

## Konteks
Situs konten + brand. Tidak ada interaktivitas app-state. Audiens mobile Indonesia (koneksi beragam). Tim = Hanif + agent; maintainability > ekosistem.

## Keputusan
Astro 5 SSG murni. Zero framework JS (React/Vue/Svelte). Vanilla `<script>` hanya untuk: menu mobile, accordion FAQ (kalau ada), copy-email.

## Konsekuensi
+ Build cepat, bundle nol-kb, murah di CF Pages, SEO default bagus.
+ Tidak ada hydration mismatch, tidak ada dep major eksternal.
− Interaktivitas kompleks (search, filter live) butuh v2 dengan islands.
