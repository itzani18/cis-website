export const validName = (v) => (v.trim().length < 2 ? 'Enter your name.' : '')

/** Accepts Indian mobile and landline numbers, with or without +91 or a leading 0. */
export const validPhone = (v) => {
  let d = v.replace(/\D/g, '')
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2)
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1)
  if (!d) return 'Enter a phone number so CIS can reply.'
  return /^[1-9]\d{9}$/.test(d) ? '' : 'Enter a 10-digit Indian phone number.'
}

export const validEmail = (v) =>
  !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Check the email address. It should look like name@company.in.'
