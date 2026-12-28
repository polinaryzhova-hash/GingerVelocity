const allowedOrigins = new Set([
  'https://gingerconcept.com',
  'https://www.gingerconcept.com',
]);

const maxBodyBytes = 24 * 1024;
// Best-effort fallback for deployments where the Cloudflare rate-limit binding is unavailable.
// Buckets are per Worker isolate, so the configured binding remains the shared production limit.
const localRateBuckets = new Map();
const localRateLimit = (key, now = Date.now()) => {
  const windowMs = 60_000;
  let bucket = localRateBuckets.get(key);
  if (!bucket || now - bucket.startedAt >= windowMs) {
    bucket = { startedAt: now, count: 0 };
    localRateBuckets.set(key, bucket);
  }
  bucket.count += 1;
  if (localRateBuckets.size > 1000) {
    for (const [bucketKey, value] of localRateBuckets) {
      if (now - value.startedAt >= windowMs) localRateBuckets.delete(bucketKey);
    }
  }
  return { success: bucket.count <= 5 };
};
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(status, body, headers = {}) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
  });
}

function error(status, code, message, headers) {
  return json(status, { ok: false, code, message }, headers);
}

function hasAllowedSource(request) {
  const origin = request.headers.get('Origin');
  if (origin !== null) return allowedOrigins.has(origin);

  const referer = request.headers.get('Referer');
  if (!referer) return false;
  try {
    return allowedOrigins.has(new URL(referer).origin);
  } catch {
    return false;
  }
}

async function readFields(request) {
  const type = (request.headers.get('Content-Type') || '').split(';', 1)[0].trim().toLowerCase();
  if (!['application/json', 'multipart/form-data', 'application/x-www-form-urlencoded'].includes(type)) {
    throw new Error('Unsupported content type');
  }
  if (!request.body || Number(request.headers.get('Content-Length')) > maxBodyBytes) {
    throw new Error('Invalid body size');
  }

  const buffer = new Uint8Array(maxBodyBytes);
  const reader = request.body.getReader();
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.byteLength > maxBodyBytes) {
        await reader.cancel();
        throw new Error('Invalid body size');
      }
      buffer.set(value, length);
      length += value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Response(buffer.subarray(0, length), {
    headers: { 'Content-Type': request.headers.get('Content-Type') },
  });
  if (type !== 'application/json') return Object.fromEntries(await body.formData());

  const data = await body.json();
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Expected a JSON object');
  }
  return data;
}

function readContact(fields) {
  const limits = { name: 120, email: 254, phone: 50, contact: 254, message: 4000, website: 254 };
  const contact = {};
  for (const [field, maxLength] of Object.entries(limits)) {
    const value = Object.hasOwn(fields, field) ? fields[field] : '';
    if (typeof value !== 'string' || value.length > maxLength) return null;
    contact[field] = value.trim();
  }

  if (contact.website || !contact.name || !contact.message) return null;
  if (!contact.email && !contact.phone && !contact.contact) return null;
  if (contact.email && !emailPattern.test(contact.email)) return null;
  if (contact.phone) {
    const digits = contact.phone.replace(/\D/g, '');
    if (digits.length < 5 || digits.length > 20) return null;
  }
  return contact;
}

async function handleContact(request, env) {
  if (request.method !== 'POST') {
    return error(405, 'method_not_allowed', 'Use POST for this endpoint.', { Allow: 'POST' });
  }
  if (!hasAllowedSource(request)) {
    return error(403, 'origin_not_allowed', 'Submit from gingerconcept.com.');
  }

  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  let limit;
  try {
    // Use the shared Cloudflare binding when available; otherwise limit within this isolate.
    limit = env.CONTACT_RATE_LIMITER
      ? await env.CONTACT_RATE_LIMITER.limit({ key: ip })
      : localRateLimit(ip);
  } catch {
    limit = localRateLimit(ip);
  }
  if (!limit.success) {
    return error(429, 'rate_limited', 'Too many requests. Try again in a minute.', { 'Retry-After': '60' });
  }

  let contact;
  try {
    contact = readContact(await readFields(request));
  } catch {
    return error(400, 'invalid_body', 'Send a valid JSON object or form body under 24 KiB.');
  }
  if (!contact) {
    return error(400, 'invalid_fields', 'Check your name, contact details and message.');
  }

  // Without a verified sender and an API key, delivery is unavailable.
  const key = env.RESEND_API_KEY?.trim();
  const from = env.CONTACT_FROM?.trim();
  if (!key || !from) {
    return error(503, 'email_not_configured', 'Email delivery is unavailable. Write to pauline@gingerconcept.com.');
  }

  const { name, email, phone, message } = contact;
  const replyTo = email || (emailPattern.test(contact.contact) ? contact.contact : '');
  const text = [
    `Name: ${name}`,
    email && `Email: ${email}`,
    phone && `Phone: ${phone}`,
    contact.contact && `Other contact: ${contact.contact}`,
    `\nProject enquiry:\n${message}`,
  ].filter(Boolean).join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: ['pauline@gingerconcept.com'],
        subject: 'New Ginger Velocity enquiry',
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (response.ok && typeof (await response.json()).id === 'string') {
      return json(200, { ok: true });
    }
  } catch {
    // Timeouts and provider failures are reported without exposing provider details.
  }
  return error(502, 'delivery_failed', 'Email delivery failed. Please try again.');
}

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') return handleContact(request, env);
    return env.ASSETS.fetch(request);
  },
};
