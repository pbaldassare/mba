import quote from './quote.js';

function risposta(status, data = {}) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}

async function post(url, body, headers = {}) {
  const response = await fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body), signal: AbortSignal.timeout(9000)
  });
  if (!response.ok) throw new Error('Servizio non disponibile');
  return response.json();
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const pronto = env.RESEND_API_KEY && env.RESEND_FROM && env.TURNSTILE_SECRET_KEY && env.TURNSTILE_SITE_KEY;
  if (request.method === 'GET') return risposta(200, { sitekey: pronto || null });
  if (request.method !== 'POST') return risposta(405);
  if (!pronto) return risposta(503);
  if (request.headers.get('origin') !== url.origin ||
      request.headers.get('content-type') !== 'application/json') return risposta(403);
  const length = Number(request.headers.get('content-length'));
  if (!length || length > 8192) return risposta(413);
  let r, mail;
  try {
    r = await request.json();
    mail = quote.richiesta(r);
    if (!mail || typeof r.token !== 'string' || !r.token || r.token.length > 2048) return risposta(400);
  } catch { return risposta(400); }
  try {
    const verifica = await post('https://challenges.cloudflare.com/turnstile/v0/siteverify',
      { secret: env.TURNSTILE_SECRET_KEY, response: r.token });
    if (!verifica.success || verifica.hostname !== url.hostname || verifica.action !== 'richiesta') return risposta(403);
    const result = await post('https://api.resend.com/emails', {
      ...mail, from: env.RESEND_FROM, to: [quote.destinatario], reply_to: r.email
    }, { Authorization: 'Bearer ' + env.RESEND_API_KEY });
    return result.id ? risposta(200, { ok: true }) : risposta(502);
  } catch { return risposta(502); }
}
