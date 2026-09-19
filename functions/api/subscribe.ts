import { json, hashIp, isEmail, isSlug, verifyTurnstile, sendEmail } from "./_utils";
import campaigns from "../../src/data/campaigns.json";

interface Env {
  DB: D1Database;
  TURNSTILE_SECRET: string;
  RESEND_API_KEY?: string;
  BREVO_API_KEY?: string;
  CONSENT_VERSION: string;
  SITE_FROM_EMAIL?: string;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const ip = request.headers.get("cf-connecting-ip") ?? "0.0.0.0";
  const form = await request.formData();

  // honeypot: bot isi, manusia tidak — jawab sukses palsu
  if ((form.get("website") as string)?.length) return json({ ok: true });

  const email = ((form.get("email") as string) ?? "").trim().toLowerCase();
  const slug = ((form.get("slug") as string) ?? "").trim();
  const turnstileToken = (form.get("cf-turnstile-response") as string) ?? "";

  if (!isEmail(email)) return json({ ok: false, error: "email_invalid" }, 400);
  if (!isSlug(slug)) return json({ ok: false, error: "slug_invalid" }, 400);

  // rate limit: max 5 submit/menit per IP (hash)
  const ipHash = await hashIp(ip);
  const recent = await env.DB
    .prepare("SELECT COUNT(*) AS n FROM leads WHERE ip_hash = ? AND created_at > unixepoch() - 60")
    .bind(ipHash)
    .first<{ n: number }>();
  if ((recent?.n ?? 0) >= 5) return json({ ok: false, error: "rate_limited" }, 429);

  // ponytail: TURNSTILE_SECRET opsional (fail-open + D1 rate limit + honeypot tetap aktif) — set secret sebelum traffic besar
  if (env.TURNSTILE_SECRET) {
    const human = await verifyTurnstile(env.TURNSTILE_SECRET, turnstileToken, ip);
    if (!human) return json({ ok: false, error: "captcha_failed" }, 403);
  }

  const token = crypto.randomUUID().replace(/-/g, ""); // juga dipakai utk unsubscribe 1-klik
  await env.DB
    .prepare(
      `INSERT INTO leads (email, source_slug, status, consent_version, ip_hash, token)
       VALUES (?, ?, 'verified', ?, ?, ?)
       ON CONFLICT(email) DO UPDATE SET
         source_slug = excluded.source_slug,
         status = 'verified',
         consent_version = excluded.consent_version,
         withdrawn_at = NULL`
    )
    .bind(email, slug, env.CONSENT_VERSION, ipHash, token)
    .run();

  await env.DB.prepare("INSERT INTO events (slug, event) VALUES (?, 'submit')").bind(slug).run();

  // welcome email: file magnet di baris pertama (single-step consent)
  const camp = (campaigns as any[]).find((c) => c.slug === slug);
  const magnetLine = camp?.magnet_url
    ? `<p><a href="${camp.magnet_url}">Download: ${camp.magnet_name ?? "file kamu"}</a></p>`
    : "";
  const unsub = `https://ppai.web.id/api/t/${token}?action=unsub`;
  const html = `
    <p>${magnetLine || "Terima kasih sudah bergabung."}</p>
    <p>Halo! Aku Hanif (PPAI). Kamu baru saja mengambil "${camp?.magnet_name ?? "materi"}" lewat halaman ${slug}.
    Sesekali aku kirim satu email berisi satu hal praktis soal AI untuk bisnismu — tanpa spam.</p>
    <p>Ada yang mau ditanya? Balas email ini saja, dibaca kok.</p>
    <p style="font-size:12px;color:#888">Kamu menerima email ini karena submit form di ppai.web.id/campaign/${slug}/
    (persetujuan: ${env.CONSENT_VERSION}). <a href="${unsub}">Berhenti berlangganan</a> kapan saja.</p>`;

  const sent = await sendEmail(env, {
    to: email,
    subject: camp?.welcome_subject ?? camp?.magnet_name ?? "Dari PPAI",
    html,
    fromName: "PPAI",
    from: env.SITE_FROM_EMAIL ?? "hello@ppai.web.id",
  });
  if (!sent.ok) console.error("email_send_failed", email, slug);

  return json({ ok: true, email_sent: sent.ok });
};
