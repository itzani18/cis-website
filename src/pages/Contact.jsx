import { motion } from 'framer-motion'
import { MapPin, Navigation, Phone } from 'lucide-react'
import { Page } from '../components/layout/Page'
import { CtaBand } from '../components/sections/CtaBand'
import { EnquiryForm } from '../components/sections/EnquiryForm'
import { PageIntro } from '../components/sections/PageIntro'
import { CardTrace } from '../components/brand/Trace'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { company, directionsUrl, mapEmbedUrl } from '../data/company'
import { whatsappUrl } from '../lib/links'
import { fadeUp, stagger } from '../lib/motion'

const methods = [
  { icon: Phone, title: 'Call the store', detail: company.phoneDisplay, action: 'Call now', href: company.phoneHref },
  { icon: WhatsAppIcon, title: 'Send a WhatsApp message', detail: company.whatsappDisplay, action: 'Open WhatsApp', href: whatsappUrl() },
  { icon: MapPin, title: 'Visit in person', detail: 'New Rajendra Nagar, Raipur', action: 'Get directions', href: directionsUrl },
]

export default function Contact() {
  return (
    <Page title="Contact Us" description="Contact Choudhary Infocom Solution in New Rajendra Nagar, Raipur. Call +91 99930 45616, message us on WhatsApp, send an enquiry or get directions to the store.">
      <PageIntro title="Contact CIS">
        Call, send a message, visit the store, or tell us what you need using the form below.
      </PageIntro>

      <motion.ul variants={stagger(0.1, 0.35)} initial="hidden" animate="show" className="shell mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
        {methods.map(({ icon: Icon, title, detail, action, href }) => (
          <motion.li key={title} variants={fadeUp}>
            <div className="card flex h-full flex-col p-7">
              <Icon size={28} strokeWidth={Icon === WhatsAppIcon ? undefined : 1.6} className="text-steel" aria-hidden="true" />
              <h2 className="mt-6 text-lg font-bold">{title}</h2>
              <p className="mt-1">{detail}</p>
              <Button href={href} size="sm" arrow className="mt-6 self-start" variant="outline">{action}</Button>
              <CardTrace />
            </div>
          </motion.li>
        ))}
      </motion.ul>

      <section id="enquiry" className="section">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)]">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="h-section">Send an enquiry</h2>
            <p className="lead mt-5 max-w-[40ch]">A few details about your equipment or requirement help us give you a useful answer.</p>
          </Reveal>
          <Reveal className="rounded-panel border border-mist bg-white p-6 shadow-card sm:p-10"><EnquiryForm /></Reveal>
        </div>
      </section>

      <section aria-labelledby="visit" className="bg-white py-[clamp(72px,9vw,128px)]">
        <Reveal className="shell">
          <div className="grid overflow-hidden rounded-panel border border-mist lg:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)]">
            <div className="on-dark bg-navy p-8 text-white/85 sm:p-12">
              <h2 id="visit" className="text-3xl font-bold text-white">Visit the store</h2>
              <address className="lead mt-6 not-italic">{company.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address>
              <p className="mt-6">Please call before you travel to check that the store is open.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={directionsUrl} variant="light" icon={Navigation}>Get directions</Button>
                <Button href={company.phoneHref} variant="ghost" icon={Phone}>Call</Button>
              </div>
            </div>
            <div className="relative min-h-[380px] bg-mist lg:min-h-[500px]">
              <iframe title="Map showing the Choudhary Infocom Solution store address in New Rajendra Nagar, Raipur" src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
            </div>
          </div>
        </Reveal>
      </section>

      <div className="bg-white">
        <CtaBand title="Equipping or maintaining an office?" text="For annual maintenance across several devices, request a quotation with your equipment numbers.">
          <Button to="/amc-it-solutions#quote" variant="light" arrow>Request an AMC quotation</Button>
          <Button to="/products-services" variant="ghost">See products and services</Button>
        </CtaBand>
      </div>
    </Page>
  )
}
