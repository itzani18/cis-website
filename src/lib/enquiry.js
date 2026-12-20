/**
 * The one integration point for every form on the site.
 *
 * Set VITE_ENQUIRY_ENDPOINT to a URL that accepts a JSON POST (CRM webhook,
 * serverless function, automation platform) and forms start delivering.
 * Until then submitEnquiry returns `{ status: 'demo' }` and the UI says
 * plainly that nothing was sent, and offers WhatsApp instead.
 *
 * Payload: { type, source, submittedAt, fields: [{ key, label, value }] }
 */
const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT

export const isDeliveryConfigured = Boolean(endpoint)

export async function submitEnquiry(payload) {
  if (!endpoint) return { status: 'demo' }
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!response.ok) throw new Error(`Enquiry endpoint responded ${response.status}`)
  return { status: 'sent' }
}

export const buildPayload = (type, fields) => ({
  type,
  source: window.location.pathname,
  submittedAt: new Date().toISOString(),
  fields: fields.filter((f) => f.value),
})

export const enquiryAsMessage = ({ type, fields }) =>
  ['Hello CIS, I have an enquiry from your website.', '', `*${type}*`, ...fields.map((f) => `${f.label}: ${f.value}`)].join('\n')
