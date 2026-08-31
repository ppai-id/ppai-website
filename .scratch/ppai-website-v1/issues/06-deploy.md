# 06 — Deploy Cloudflare Pages + README final

Blocked by: 05
Blocks: —

## Task
Buat CF Pages project `ppai-website` (wrangler pages, direct upload via CI atau git integration), build command `npm run build`, output `dist/`. Push repo ke GitHub ppai-id/ppai-website (branch main). Set custom domain ppai.web.id (perlu DNS record — kalau belum bisa, catat sebagai tindak lanjut). Update README: URL live, cara deploy, cara tulis artikel.

## Acceptance
- Live URL 200 + title benar + 5 route render.
- `npm run build` hijau di CI/deploy log.
- Git log bersih (conventional commits, tanpa secrets).
- Post-deploy verify (ui-deployment-qa): konten render, bukan blank shell.
