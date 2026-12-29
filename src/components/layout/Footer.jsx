import { Link } from 'react-router-dom'
import { MapPin, Phone } from 'lucide-react'
import { company, directionsUrl, navigation } from '../../data/company'
import { hardware, services } from '../../data/catalogue'
import { whatsappUrl } from '../../lib/links'
import { Logo } from '../brand/Logo'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

const linkCls = 'inline-block py-1.5 text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline'

const Column = ({ title, children }) => (
  <div>
    <h2 className="mb-3 text-base font-bold tracking-normal text-white">{title}</h2>
    {children}
  </div>
)

export function Footer() {
  return (
    <footer className="on-dark bg-board text-white/75">
      <div className="shell grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_.8fr_1.2fr_1.4fr] lg:py-20">
        <div>
          <Logo light />
          <p className="mt-6 max-w-[34ch]">IT hardware, infrastructure and technical support in Raipur since {company.established}.</p>
        </div>
        <Column title="Pages">
          <ul>{navigation.map((n) => <li key={n.to}><Link to={n.to} className={linkCls}>{n.label}</Link></li>)}</ul>
        </Column>
        <Column title="Products and services">
          <ul>
            {[...hardware, ...services].map((i) => (
              <li key={i.id}><Link to={i.href ?? `/products-services#${i.id}`} className={linkCls}>{i.short}</Link></li>
            ))}
          </ul>
        </Column>
        <Column title="Contact">
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 py-1.5 transition-colors hover:text-white">
            <MapPin size={20} className="mt-1 shrink-0 text-copper" aria-hidden="true" />
            <address className="not-italic">{company.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address>
          </a>
          <a href={company.phoneHref} className="mt-2 flex min-h-11 items-center gap-3 transition-colors hover:text-white">
            <Phone size={20} className="shrink-0 text-copper" aria-hidden="true" />{company.phoneDisplay}
          </a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 transition-colors hover:text-white">
            <WhatsAppIcon size={20} className="shrink-0 text-copper" />Message on WhatsApp
          </a>
        </Column>
      </div>
      <div className="border-t border-white/12">
        <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-1 py-6 pr-24 text-[0.9375rem]">
          <p>© {new Date().getFullYear()} {company.name}</p>
          <p>{company.city}, India</p>
        </div>
      </div>
    </footer>
  )
}
