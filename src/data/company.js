/** Single source of truth for verified business details. */
export const company = {
  name: 'Choudhary Infocom Solution',
  short: 'CIS',
  established: 2012,
  city: 'Raipur, Chhattisgarh',
  phoneDisplay: '+91 99930 45616',
  phoneHref: 'tel:+919993045616',
  // WhatsApp bot (n8n workflow cis_chatbot).
  whatsappNumber: '15559231244',
  // Shown to visitors. Chats still open on the bot number above.
  whatsappDisplay: '+91 99930 45616',
  addressLines: [
    'RDA Bhakt Mata Karma Complex',
    'Shop No. 29, Ground Floor',
    'Opposite Sai Baba Nursing Home',
    'New Rajendra Nagar, Raipur',
    'Chhattisgarh – 492001',
  ],
}

const mapQuery = encodeURIComponent(
  'RDA Bhakt Mata Karma Complex, Opposite Sai Baba Nursing Home, New Rajendra Nagar, Raipur, Chhattisgarh 492001',
)
export const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`

/** Derived from the verified founding year, so it never goes stale. */
export const yearsInBusiness = () => new Date().getFullYear() - company.established

export const navigation = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products-services', label: 'Products & Services' },
  { to: '/amc-it-solutions', label: 'AMC & IT Solutions' },
  { to: '/contact', label: 'Contact' },
]
