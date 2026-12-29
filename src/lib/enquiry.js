/**
 * The one integration point for every form on the site.
 *
 * VITE_ENQUIRY_ENDPOINT is the n8n webhook "CIS website enquiry". It saves the
 * enquiry, alerts the owner on WhatsApp and answers { ok: true, id }.
 * Without it submitEnquiry returns `{ status: 'demo' }` and the UI says
 * plainly that nothing was sent, and offers WhatsApp instead.
 *
 * Payload: { type, source, submittedAt, website, fields: [{ key, label, value }] }
 * `website` is a hidden field that only spam bots fill in.
 */
const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT

export const isDeliveryConfigured = Boolean(endpoint)

export async function submitEnquiry(payload) {
  if (!endpoint) return { status: 'demo' }
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000),
  })
  if (!response.ok) throw new Error(`Enquiry endpoint responded ${response.status}`)
  // Only a confirmed enquiry number counts as sent.
  const { ok, id } = await response.json()
  if (!ok || !id) throw new Error('Enquiry endpoint did not confirm the enquiry')
  return { status: 'sent', id }
}

export const buildPayload = (type, fields, website = '') => ({
  type,
  website,
  source: window.location.pathname,
  submittedAt: new Date().toISOString(),
  fields: fields.filter((f) => f.value),
})

export const enquiryAsMessage = ({ type, fields }) =>
  ['Hello CIS, I have an enquiry from your website.', '', `*${type}*`, ...fields.map((f) => `${f.label}: ${f.value}`)].join('\n')

/** The WhatsApp bot recognises the number and links this chat to the saved enquiry. */
export const enquiryNumberMessage = (id) => `Hello CIS, my website enquiry number is ${id}.`
