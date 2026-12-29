import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Page } from '../components/layout/Page'
import { CtaBand } from '../components/sections/CtaBand'
import { PageIntro } from '../components/sections/PageIntro'
import { ProductCard } from '../components/sections/ProductCard'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { hardware, services } from '../data/catalogue'
import { cardIn, ease, inView } from '../lib/motion'
import { whatsappUrl } from '../lib/links'

const filters = [
  { id: 'all', label: 'Everything' },
  { id: 'hardware', label: 'Hardware' },
  { id: 'services', label: 'Services' },
]

function Filter({ value, onChange }) {
  return (
    <div role="group" aria-label="Filter products and services" className="mt-10 inline-flex rounded-2xl border border-mist bg-white p-1.5 shadow-card">
      {filters.map(({ id, label }) => {
        const on = id === value
        return (
          <button
            key={id} type="button" aria-pressed={on} onClick={() => onChange(id)}
            className={`relative min-h-11 rounded-xl px-3 font-semibold transition-colors duration-300 active:scale-[.97] min-[400px]:px-4 sm:px-6 ${on ? 'text-white' : 'text-graphite hover:text-steel'}`}
          >
            {on && <motion.span layoutId="filter" transition={{ duration: 0.45, ease }} className="absolute inset-0 rounded-xl bg-navy" />}
            <span className="relative">{label}</span>
          </button>
        )
      })}
    </div>
  )
}

const Block = ({ children, className }) => (
  <motion.section
    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
    transition={{ duration: 0.5, ease }} className={className}
  >
    <div className="shell">{children}</div>
  </motion.section>
)

export default function ProductsServices() {
  const [filter, setFilter] = useState('all')
  const { key, hash } = useLocation()

  // A link to a specific card must never land on a filtered-out item.
  const [seenKey, setSeenKey] = useState(key)
  if (key !== seenKey) {
    setSeenKey(key)
    if (hash) setFilter('all')
  }

  return (
    <Page title="Products and Services" description="Computers, printers, servers, accessories and software, plus repair, AMC, on-site support and office IT setup from Choudhary Infocom Solution, Raipur.">
      <PageIntro title="Products and services" below={<Filter value={filter} onChange={setFilter} />}>
        Hardware to buy and people to look after it. Choose what you need and send an enquiry for that item directly.
      </PageIntro>

      <AnimatePresence mode="popLayout">
        {filter !== 'services' && (
          <Block key="hardware" className="pt-16 pb-12 lg:pt-20">
            <Reveal as="h2" className="h-section">Hardware and software</Reveal>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
              {hardware.map((item, i) => (
                <motion.li key={item.id} {...inView} variants={cardIn} custom={(i < 2 ? i : i - 2) * 0.14} className={i < 2 ? 'lg:col-span-3' : `lg:col-span-2 ${i === 4 ? 'md:col-span-2' : ''}`}>
                  <ProductCard item={item} sizes={i < 2 ? '(min-width: 1024px) 610px, 100vw' : '(min-width: 1024px) 400px, 100vw'} />
                </motion.li>
              ))}
            </ul>
          </Block>
        )}
        {filter !== 'hardware' && (
          <Block key="services" className="pt-12 pb-12">
            <Reveal className="grid items-end gap-x-12 gap-y-3 lg:grid-cols-2">
              <h2 className="h-section">Services</h2>
              <p className="lead max-w-[48ch] lg:justify-self-end">For equipment bought from CIS, and for equipment you already own.</p>
            </Reveal>
            <ul className="mt-10 grid gap-6 xl:grid-cols-2">
              {services.map((item, i) => (
                <motion.li key={item.id} {...inView} variants={cardIn} custom={(i % 2) * 0.16}>
                  <ProductCard item={item} horizontal sizes="(min-width: 768px) 400px, 100vw" />
                </motion.li>
              ))}
            </ul>
          </Block>
        )}
      </AnimatePresence>

      <div className="pt-12 lg:pt-16">
        <CtaBand title="Need several items together?" text="Send one enquiry for a complete requirement: equipment, setup and maintenance.">
          <Button to="/contact#enquiry" variant="light" arrow>Make an enquiry</Button>
          <Button href={whatsappUrl()} variant="ghost" icon={WhatsAppIcon}>Ask on WhatsApp</Button>
        </CtaBand>
      </div>
    </Page>
  )
}
