# Plan — PPAI Website Blog Enhancement

**Umbrella:** Vikunja task #32 (existing) → akan dipecah jadi sub-task
**Tanggal:** 2026-08-31
**Tujuan:** Upgrade jurnal PPAI dari content collection sederhana → sistem blog production-ready

---

## 1. Current State (v2 live)

| Komponen | Status |
|---|---|
| Stack | Astro 5.18 static (SSG), zero JS framework |
| Content | 3 artikel seed di `src/content/jurnal/` (Markdown + frontmatter, `draft: true`) |
| Schema | `title, description, pubDate, draft, tags[]` |
| Routing | `/jurnal` (list), `/jurnal/[slug]` (detail) |
| Deploy | Cloudflare Pages (wrangler direct upload) |
| Design | Hallmark — PPAI brand tokens (sand/ember, Cormorant + Plus Jakarta Sans) |

**Keterbatasan saat ini:**
- Tidak ada kategori/series, hanya tags array
- Tidak ada pagination (semua artikel render di satu halaman)
- Tidak ada RSS/Atom feed
- Tidak ada search, related posts, reading time
- Tidak ada author profile, series, canonical URL, OG image per artikel
- Draft gating manual (flip `draft: false` + push = live)
- Tidak ada CMS/admin UI — Hanif edit file Markdown langsung

---

## 2. Requirements (dari percakapan + konteks PPAI)

### Must-have (Phase 1)
1. **Pagination** — 6-9 artikel per halaman, SEO-friendly URL (`/jurnal/page/2/`)
2. **Kategori/Series** — topik: "AI AT WORK", "THE SYSTEM", "TOOL CLARITY" (sesuai pillar brand)
3. **RSS/Atom feed** — untuk newsletter & syndication
3. **Reading time** — otomatis dari word count
4. **Related posts** — 3 artikel lain same category/tag
5. **OG image per artikel** — generate dari template (Hallmark) atau manual
6. **Canonical URL + JSON-LD BlogPosting** — SEO

### Nice-to-have (Phase 2)
7. **Search client-side** — Pagefind (static, no backend)
8. **Series/part support** — "Bagian 1/3" dengan navigasi prev/next
9. **Author profile** — Hanif + future guest writers
10. **Newsletter signup** — embed form (Buttondown/ConvertKit) di akhir artikel
11. **Comments** — Giscus (GitHub Discussions) atau Webmention

### Future (Phase 3+)
12. **CMS admin UI** — Decap CMS (Git-based) atau Cloudflare D1 + custom admin (seperti PromptAura)
13. **Multi-language** — ID/EN (kalau audience global)
14. **Analytics custom** — Plausible/Umami self-hosted

---

## 3. Tech Stack Recommendation

### Option A: **Stay Pure Static (Recommended untuk sekarang)**
| Layer | Tool | Alasan |
|---|---|---|
| Framework | **Astro 5** (tetap) | Sudah jalan, performa bagus, content collections native |
| Content | **Astro Content Collections v2** (glob loader) | Schema Zod, hot reload, type-safe, `getCollection` |
| Pagination | Astro `paginate()` built-in | Zero config, generate static pages |
| RSS | `@astrojs/rss` official | Minimal, standard |
| Search | **Pagefind** (static) | <50KB gz, no server, index at build time |
| OG Image | **Sharp + Astro endpoint** atau **Satori** (SVG→PNG) | Generate di build, zero runtime |
| CMS (optional) | **Decap CMS** (Netlify CMS fork) | Git-based, PR workflow, gratis, host di CF Pages |

**Keuntungan:** Zero server cost, zero backend maintenance, keamanan maksimal, CF Pages free tier cukup.
**Kekurangan:** Tidak ada WYSIWYG editor; Hanif tetap edit Markdown (atau pakai Decap CMS UI nanti).

### Option B: **Hybrid — Astro + Headless CMS (Cloudflare D1)**
| Layer | Tool |
|---|---|
| CMS Backend | Cloudflare D1 (SQLite) + Hono API (sudah dipakai PromptAura) |
| Admin UI | Custom React/Astro island (prompt-aura-admin pattern) |
| Frontend | Astro static + ISR via CF Workers (atau full SSG rebuild on webhook) |

**Kapan pilih B:** Kalau butuh multi-author workflow, scheduling publish, media library, atau Hanif mau edit di mobile tanpa git.

**Rekomendasi saya: Option A dulu.** PPAI audience = UMKM Indonesia, konten evergreen, volume artikel ~1-2/minggu. Static scale ke ribuan artikel tanpa masalah. Decap CMS bisa ditambah nanti kalau butuh UI.

---

## 4. Implementation Plan (Phased)

### Phase 1 — Core Blog Features (1-2 sesi)
**Ticket breakdown (`.scratch/ppai-blog-v1/issues/`):**

| # | Ticket | Blocker | AC |
|---|---|---|---|
| 01 | Upgrade content schema + migrate 3 seed | — | Zod schema v2: `category` enum, `series?`, `coverImage?`, `readingTime` computed |
| 02 | Pagination `/jurnal/page/[n]/` | 01 | 6 per halaman, `rel=prev/next`, canonical |
| 03 | Category pages `/jurnal/kategori/[slug]/` | 01 | List + pagination per kategori |
| 04 | RSS/Atom feed (`/jurnal/rss.xml`) | 01 | Valid XML, 20 latest, full content |
| 05 | Reading time + related posts | 01 | Helper util, inject di detail + list card |
| 06 | OG image generator endpoint | 01 | `/og/jurnal/[slug].png` → Sharp template (Cormorant headline + ember accent) |
| 07 | JSON-LD BlogPosting + canonical | 01 | Valid Google Rich Results test |
| 08 | Pagefind search index + UI | 07 | `/search` page, client-only, <50KB |

### Phase 2 — Polish & Growth (opsional, tergantung kebutuhan)
| # | Ticket |
|---|---|
| 09 | Series support (`series`, `part`) + prev/next nav |
| 10 | Author profile component + bio di footer artikel |
| 11 | Newsletter embed (Buttondown) di akhir artikel |
| 12 | Giscus comments (GitHub Discussions) |
| 13 | Decap CMS setup (admin UI di `/admin`) |

### Phase 3 — Scale (kalau volume naik)
| # | Ticket |
|---|---|
| 14 | ISR / on-demand revalidation via CF Workers |
| 15 | Multi-author workflow + guest writer flow |
| 16 | Analytics dashboard (Plausible self-hosted) |

---

## 5. Migration Path (Zero Downtime)

1. **Branch `feat/blog-v1`** dari `main`
2. **Schema migration:** extend Zod, tambah field optional dengan default — artikel lama tetap valid
3. **Feature flags:** pagination/RSS/search behind env flag, aktifkan setelah QA
4. **Deploy preview** di CF Pages preview URL → Hanif review
5. **Merge → main** → auto-deploy production (sudah 1 push = 1 deploy)
6. **Rollback:** `git revert` + push (CF Pages rollback otomatis ke deploy sebelumnya)

---

## 6. Estimasi & Decision Points

| Phase | Estimasi | Decision Point |
|---|---|---|
| 1 (Core) | 1-2 sesi agent | Mau pakai Pagefind search atau skip dulu? |
| 2 (Polish) | 1 sesi | Butuh Decap CMS sekarang atau nanti? |
| 3 (Scale) | — | Tunda sampai volume >20 artikel/bulan |

---

## 7. Questions for Hanif (Review)

1. **Search:** Pagefind static (gratis, simple) vs skip dulu?
2. **CMS UI:** Decap CMS (git-based, gratis) Phase 1 atau Phase 2?
3. **OG Image:** Generate otomatis Sharp (butuh install Sharp, build lama ~30s) atau manual upload ke R2 dulu?
4. **Comments:** Giscus (butuh GitHub Discussions repo) atau tidak?
5. **Kategori:** Pakai 3 pillar brand (AI AT WORK / THE SYSTEM / TOOL CLARITY) atau custom?
6. **Series:** Butuh dukungan "Part 1/2/3" sekarang?

---

## 8. Next Action

Kalau plan di-approve → saya buat tiket Vikunja per ticket di atas + mulai **Ticket 01 (schema upgrade)** di branch `feat/blog-v1`.

**File plan ini:** `/root/repo-workspace/ppai-website/docs/blog-enhancement-plan.md` (sudah ditulis)

---

*Ready for review. Balas nomor pertanyaan 1-6 + approve/ubah, lalu saya eksekusi.*