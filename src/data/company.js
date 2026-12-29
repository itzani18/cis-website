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

// The RDA Complex pin chosen by the business on Google Maps.
const mapPin = '21.2253757,81.6580507'
export const mapEmbedUrl = `https://www.google.com/maps?q=${mapPin}&z=17&output=embed`
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapPin}`

/** Derived from the verified founding year, so it never goes stale. */
export const yearsInBusiness = () => new Date().getFullYear() - company.established

export const navigation = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products-services', label: 'Products & Services' },
  { to: '/amc-it-solutions', label: 'AMC & IT Solutions' },
  { to: '/contact', label: 'Contact' },
]
