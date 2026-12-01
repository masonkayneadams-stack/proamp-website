import { calculate, estimateNotes } from '../../smoke-alarms/estimate';

const PHONE = '0401 881 025';

export async function POST(req: Request) {
  if (req.headers.get('origin') !== new URL(req.url).origin)
    return Response.json({ error: 'Please submit the form from our website.' }, { status: 403 });
  if (Number(req.headers.get('content-length') || 0) > 12000)
    return Response.json({ error: 'Message too long.' }, { status: 413 });

  let b: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 12000) return Response.json({ error: 'Message too long.' }, { status: 413 });
    b = JSON.parse(raw);
  } catch {
    return Response.json({ error: 'Please check your details and try again.' }, { status: 400 });
  }

  // Honeypot field: real visitors never fill it in.
  if (b.website) return Response.json({ error: 'Unable to submit.' }, { status: 400 });

  const clean = (v: unknown, n = 200) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
  const name = clean(b.name), phone = clean(b.phone, 30), email = clean(b.email), suburb = clean(b.suburb);
  if (
    !name || !suburb ||
    !/^\+?[\d\s()-]{8,20}$/.test(phone) || phone.replace(/\D/g, '').length < 8 ||
    (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
    b.consent !== true
  )
    return Response.json({ error: 'Please check your name, phone, suburb and consent.' }, { status: 400 });

  let notes = clean(b.notes, 1500), bedrooms = clean(b.bedrooms);
  if (b.estimator) {
    try {
      const result = calculate(b.estimator as Parameters<typeof calculate>[0]);
      notes = estimateNotes(b.estimator as Parameters<typeof estimateNotes>[0]) + '\nCustomer notes: ' + clean(b.notes, 500);
      bedrooms = String(result.bedrooms);
    } catch {
      return Response.json({ error: 'Please check your questionnaire answers.' }, { status: 400 });
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL || 'admin@proampelectrical.com.au';
  const from = process.env.ENQUIRY_FROM_EMAIL || 'Proamp Website <onboarding@resend.dev>';
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set; enquiry could not be emailed.');
    return Response.json({ error: `Your request could not be sent. Please call ${PHONE}.` }, { status: 503 });
  }

  const reference = crypto.randomUUID().slice(0, 8).toUpperCase();
  const service = clean(b.service) || 'General enquiry';
  const received = new Date().toLocaleString('en-AU', { timeZone: 'Australia/Brisbane' });
  const lines: [string, string][] = [
    ['Reference', reference],
    ['Received', received + ' (Brisbane time)'],
    ['Service', service],
    ['Name', name],
    ['Phone', phone],
    ['Email', email || '—'],
    ['Suburb', suburb],
    ['Customer type', clean(b.role) || '—'],
    ['Bedrooms', bedrooms || '—'],
    ['Preferred time', clean(b.time) || '—'],
    ['Page', clean(b.source, 1000) || '—'],
    ['Consent', 'Agreed to contact about this enquiry; privacy notice v1'],
  ];
  const text =
    lines.map(([k, v]) => `${k}: ${v}`).join('\n') +
    `\n\nNotes:\n${notes || '—'}\n\nCall the customer to confirm the quote and installation time.`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email || undefined,
        subject: `New website enquiry: ${service} — ${name}, ${suburb} [${reference}]`,
        text,
      }),
    });
    if (!res.ok) {
      console.error('Resend error', res.status, await res.text());
      throw new Error('send failed');
    }
  } catch {
    return Response.json({ error: `Your request could not be sent. Please try again or call ${PHONE}.` }, { status: 503 });
  }

  return Response.json({ ok: true, reference }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
}
