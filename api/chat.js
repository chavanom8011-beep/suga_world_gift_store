import { createHmac } from 'node:crypto';

function json(status, body, headers = {}) {
  return {
    statusCode: status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers },
    body: JSON.stringify(body),
  };
}

function isSameOrigin(origin, host) {
  if (!origin || !host) return false;
  let parsed;
  try {
    parsed = new URL(origin);
  } catch {
    return false;
  }
  if (parsed.host === host) return true;
  // Allow localhost / 127.0.0.1 dev origins regardless of port.
  return /^(localhost|127\.0\.0\.1):/.test(parsed.host);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(405, { error: 'Method Not Allowed' }, { Allow: 'POST' });
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  const webhookSecret = process.env.N8N_WEBHOOK_SECRET;
  if (!webhookUrl || !webhookSecret) {
    return json(503, { error: 'Chat service is not configured' });
  }

  if (!isSameOrigin(req.headers.origin, req.headers.host)) {
    return json(403, { error: 'Forbidden' });
  }

  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  if (!message || message.length >= 500) {
    return json(400, { error: 'Message must be a non-empty string under 500 characters' });
  }

  const payload = {
    message,
    source: 'suga-world-gift-store',
    timestamp: String(Date.now()),
  };
  const payloadString = JSON.stringify(payload);
  const signature = createHmac('sha256', webhookSecret)
    .update(`${payload.timestamp}.${payloadString}`)
    .digest('hex');

  try {
    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Timestamp': payload.timestamp,
        'X-Signature': signature,
      },
      body: payloadString,
      signal: AbortSignal.timeout(15000),
    });

    const text = await upstream.text();
    if (!upstream.ok) {
      return json(502, { error: 'Upstream service failed' });
    }

    try {
      const data = text ? JSON.parse(text) : {};
      return {
        statusCode: upstream.status,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(data),
      };
    } catch {
      return json(502, { error: 'Invalid upstream response' });
    }
  } catch {
    return json(502, { error: 'Unable to reach chat service' });
  }
}
