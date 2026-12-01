import { calculate, estimateNotes, type Answers } from './smoke-alarms/estimate';

// Web3Forms access key (https://web3forms.com). It is designed to be public in
// the browser; it only lets people send messages to the inbox it was created for.
// NEXT_PUBLIC_WEB3FORMS_KEY overrides it at build time if set.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || 'edcdde6f-9517-4cf3-b99c-625ad63d22bf';

const PHONE = '0401 881 025';

type Extra = { service: string; estimator?: Answers };

/** Validates the form, emails it to Proamp via Web3Forms and returns a reference. */
export async function sendEnquiry(f: FormData, { service, estimator }: Extra): Promise<string> {
  const get = (k: string, n = 200) => String(f.get(k) ?? '').trim().slice(0, n);

  // Honeypot field: real visitors never fill it in.
  if (get('website')) throw Error('Unable to submit.');

  const name = get('name'), phone = get('phone', 30), email = get('email'), suburb = get('suburb');
  if (
    !name || !suburb ||
    !/^\+?[\d\s()-]{8,20}$/.test(phone) || phone.replace(/\D/g, '').length < 8 ||
    (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
    f.get('consent') !== 'on'
  )
    throw Error('Please check your name, phone, suburb and consent.');

  let notes = get('notes', 1500), bedrooms = get('bedrooms');
  if (estimator) {
    const result = calculate(estimator);
    notes = estimateNotes(estimator) + '\nCustomer notes: ' + get('notes', 500);
    bedrooms = String(result.bedrooms);
  }

  if (!ACCESS_KEY) throw Error(`Online enquiries are not set up yet. Please call ${PHONE}.`);

  const reference = crypto.randomUUID().slice(0, 8).toUpperCase();
  const body = {
    access_key: ACCESS_KEY,
    subject: `New website enquiry: ${service} — ${name}, ${suburb} [${reference}]`,
    from_name: 'Proamp Website',
    replyto: email || undefined,
    botcheck: false,
    Reference: reference,
    Service: service,
    Name: name,
    Phone: phone,
    Email: email || '—',
    Suburb: suburb,
    'Customer type': get('role') || '—',
    Bedrooms: bedrooms || '—',
    'Preferred time': get('time') || '—',
    Notes: notes || '—',
    Page: (location.pathname + location.search).slice(0, 1000),
    Consent: 'Agreed to contact about this enquiry; privacy notice v1',
  };

  let ok = false;
  try {
    const r = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    const j = (await r.json()) as { success?: boolean };
    ok = r.ok && j.success === true;
  } catch {}
  if (!ok) throw Error(`Your request could not be sent. Please try again or call ${PHONE}.`);
  return reference;
}
