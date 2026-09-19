interface Env { DB: D1Database }

export const onRequestGet: PagesFunction<Env> = async ({ params, request, env }) => {
  const token = String(params.token ?? "");
  const action = new URL(request.url).searchParams.get("action") ?? "unsub";
  const noStore = { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" };

  if (!/^[a-f0-9]{32}$/.test(token)) return new Response("Link tidak valid.", { status: 400, headers: noStore });
  if (action !== "unsub") return new Response("Aksi tidak dikenal.", { status: 400, headers: noStore });

  const res = await env.DB
    .prepare("UPDATE leads SET status = 'unsubscribed', withdrawn_at = unixepoch() WHERE token = ? AND status != 'unsubscribed'")
    .bind(token)
    .run();
  const body = res.meta.changes
    ? "<h1>Berhasil.</h1><p>Kamu sudah berhenti berlangganan. Data email kamu dihapus dari daftar kirim dalam 30 hari.</p>"
    : "<h1>OK.</h1><p>Email kamu memang sudah tidak terdaftar di daftar kirim.</p>";
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:system-ui;max-width:32rem;margin:4rem auto;padding:0 1rem">${body}</body>`,
    { headers: noStore }
  );
};
