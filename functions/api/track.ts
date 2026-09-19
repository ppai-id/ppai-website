interface Env { DB: D1Database }

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: { slug?: string; event?: string };
  try {
    body = await request.json();
  } catch {
    return new Response(null, { status: 400 });
  }
  const slug = (body.slug ?? "").trim();
  const event = (body.event ?? "").trim();
  if (!/^[a-z0-9][a-z0-9-]{0,80}$/.test(slug)) return new Response(null, { status: 400 });
  if (!["view", "download"].includes(event)) return new Response(null, { status: 400 });
  // ponytail: track tanpa rate limit per-IP — spam events hanya polusi analytics, bukan data leads
  await env.DB.prepare("INSERT INTO events (slug, event) VALUES (?, ?)").bind(slug, event).run();
  return new Response(null, { status: 204 });
};
