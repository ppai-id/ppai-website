// Shared helpers untuk Pages Functions (underscore = tidak jadi route)
export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export const hashIp = async (ip: string): Promise<string> => {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 16);
};

// ponytail: regex sederhana cukup — MX check ditambah kalau bounce rate jadi masalah
export const isEmail = (s: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) && s.length <= 254;

export const isSlug = (s: string): boolean => /^[a-z0-9][a-z0-9-]{0,80}$/.test(s);

export async function verifyTurnstile(secret: string, token: string, ip: string): Promise<boolean> {
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  const data = (await res.json()) as { success: boolean };
  return data.success === true;
}

interface EmailMsg { to: string; subject: string; html: string; fromName: string; from: string }

/** Resend primary, Brevo fallback — swap-proof adapter */
export async function sendEmail(env: Record<string, string>, msg: EmailMsg): Promise<{ ok: boolean; via: string }> {
  if (env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ from: `${msg.fromName} <${msg.from}>`, to: [msg.to], subject: msg.subject, html: msg.html }),
    });
    if (res.ok) return { ok: true, via: "resend" };
  }
  if (env.BREVO_API_KEY) {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": env.BREVO_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({
        sender: { name: msg.fromName, email: msg.from },
        to: [{ email: msg.to }],
        subject: msg.subject,
        htmlContent: msg.html,
      }),
    });
    if (res.ok) return { ok: true, via: "brevo" };
  }
  return { ok: false, via: "none" };
}
