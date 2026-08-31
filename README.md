# ppai-website

Situs web PPAI (Pijar Pintar AI) — content hub + blog. Astro 5 static, Hallmark Aurora design system, deploy Cloudflare Pages.

**Mulai di sini:** `CONTEXT.md` (glossary + brand + design lock) → `docs/spec.md` (scope build) → `.scratch/ppai-website-v1/issues/` (tickets).

## Commands
- `npm install` — deps
- `npm run dev` — dev server :4321
- `npm run build` — production build → dist/
- `npm test` — vitest

## Rules for agents & contributors
- Semua warna/font via `src/styles/tokens.css`. No inline hex/oklch di komponen.
- Copy UI: Bahasa Indonesia formal-netral, tanpa hype words.
- No invented metrics/testimonials.
- Hallmark gates: no gradient text, no italic headings, no fake chrome, fade-only motion, focus ring ≥3:1, verified at 320/375/414/768.
- Commit conventional (feat/fix/docs/chore/test). 1 push = 1 deploy (CF Pages auto).
- Issue tracker: local markdown `.scratch/<feature>/issues/` (see `docs/agents/issue-tracker.md`).
- Domain docs: `CONTEXT.md` + `docs/adr/` (see `docs/agents/domain.md`).
