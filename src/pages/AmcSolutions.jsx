import { motion } from 'framer-motion'
import { CalendarCheck, MapPinCheck, Phone, TriangleAlert } from 'lucide-react'
import { Page } from '../components/layout/Page'
import { CoverageTabs } from '../components/sections/CoverageTabs'
import { CtaBand } from '../components/sections/CtaBand'
import { QuoteForm } from '../components/sections/QuoteForm'
import { Button } from '../components/ui/Button'
import { Photo } from '../components/ui/Photo'
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { company } from '../data/company'
import { images } from '../data/images'
import { whatsappUrl } from '../lib/links'
import { ease, fadeUp, stagger } from '../lib/motion'

const kinds = [
  { icon: CalendarCheck, title: 'Preventive maintenance', when: 'Before something fails', text: 'Planned checks that look for wear, dust, heat and early faults while equipment is still working.', points: ['Planned in advance with you', 'Cleaning, checks and adjustments', 'Issues reported before they grow'] },
  { icon: TriangleAlert, title: 'Breakdown maintenance', when: 'When something stops', text: 'Fault finding and repair when a computer, printer, server or network device stops working.', points: ['You report the fault to CIS', 'The equipment is inspected', 'Repair or next steps are explained'] },
]

const steps = [
  { title: 'Tell us what you have', text: 'Share the type and number of devices, and where they are.' },
  { title: 'Agree the cover', text: 'We discuss the equipment, the maintenance you need and the terms.' },
  { title: 'Review the quotation', text: 'You receive a quotation based on that scope before anything starts.' },
  { title: 'Maintenance begins', text: 'Work follows the agreed contract through the year.' },
]

function Hero() {
  return (
    <section className="on-dark bg-navy">
      <div className="shell grid items-center gap-x-14 gap-y-12 pt-28 pb-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:pt-32 lg:pb-24">
        <motion.div variants={stagger(0.1, 0.1)} initial="hidden" animate="show">
          <motion.h1 variants={fadeUp} className="h-display text-white">AMC and IT solutions</motion.h1>
          <motion.p variants={fadeUp} className="lead mt-6 max-w-[50ch] text-white/85">
            An annual maintenance contract puts the care of your computers, printers, servers and networking in one place, with technical support at your premises.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
            <Button to="#quote" variant="light" arrow>Request a quotation</Button>
            <Button href={whatsappUrl('Hello CIS, I would like to know more about an annual maintenance contract (AMC).')} variant="ghost" icon={WhatsAppIcon}>Ask about AMC</Button>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease }} className="h-72 overflow-hidden rounded-panel sm:h-96 lg:h-[480px]">
          <Photo image={images.serverAisle} priority sizes="(min-width: 1024px) 600px, 100vw" />
        </motion.div>
      </div>
    </section>
  )
}

export default function AmcSolutions() {
  return (
    <Page title="AMC and IT Solutions" description="Annual maintenance contracts in Raipur for desktops, laptops, printers, scanners, servers and networking, with preventive, breakdown and on-site support from CIS.">
      <Hero />

      <section className="section">
        <div className="shell">
          <Reveal className="mb-12 grid items-end gap-x-12 gap-y-4 lg:grid-cols-2">
            <h2 className="h-section">What an AMC can cover</h2>
            <p className="lead max-w-[48ch] lg:justify-self-end">Include one type of equipment or all of it. The exact scope is agreed in your contract.</p>
          </Reveal>
          <Reveal><CoverageTabs /></Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell">
          <Reveal as="h2" className="h-section max-w-[20ch]">Two kinds of maintenance, one agreement</Reveal>
          <RevealGroup className="mt-12 grid overflow-hidden rounded-card border border-mist md:grid-cols-2" step={0.15}>
            {kinds.map(({ icon: Icon, title, when, text, points }, i) => (
              <RevealItem key={title} className={`p-7 sm:p-10 ${i ? 'on-dark bg-navy text-white/85' : 'bg-porcelain'}`}>
                <div className="flex items-center justify-between gap-4">
                  <p className={`font-medium ${i ? 'text-gold' : 'text-steel'}`}>{when}</p>
                  <Icon size={32} strokeWidth={1.5} className={i ? 'text-gold' : 'text-steel'} aria-hidden="true" />
                </div>
                <h3 className={`mt-5 text-2xl font-bold sm:text-3xl ${i ? 'text-white' : ''}`}>{title}</h3>
                <p className="mt-4 max-w-[48ch]">{text}</p>
                <ol className="mt-8">
                  {points.map((p, n) => (
                    <li key={p} className="relative pb-5 pl-8 last:pb-0">
                      {n < points.length - 1 && <span className={`absolute top-3 bottom-[-12px] left-[5px] w-0.5 ${i ? 'bg-white/25' : 'bg-[#c5d1e2]'}`} aria-hidden="true" />}
                      <span className={`absolute top-[7px] left-0 size-3 rounded-full ${i ? 'bg-gold' : 'bg-steel'}`} aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ol>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className="mt-20 grid items-center gap-x-16 gap-y-10 lg:mt-28 lg:grid-cols-2">
            <Reveal className="aspect-[3/2] overflow-hidden rounded-panel"><Photo image={images.repair} sizes="(min-width: 1024px) 600px, 100vw" /></Reveal>
            <RevealGroup>
              <RevealItem><MapPinCheck size={38} strokeWidth={1.4} className="text-steel" aria-hidden="true" /></RevealItem>
              <RevealItem as="h2" className="h-section mt-5">Support where the equipment is</RevealItem>
              <RevealItem as="p" className="lead mt-5 max-w-[54ch]">
                Many faults only make sense in place: the cable, the power point, the shared printer, the network. On-site technical support means the problem is checked where it happens.
              </RevealItem>
              <RevealItem as="div" className="mt-8 border-l-2 border-gold pl-6">
                <h3 className="text-lg font-bold">AMC client references</h3>
                <p className="mt-2 max-w-[54ch]">
                  CIS’s AMC client references include <strong className="font-semibold text-navy">HUDCO</strong> and <strong className="font-semibold text-navy">CSEB</strong>. They are named as client references only and do not indicate a partnership or endorsement.
                </p>
              </RevealItem>
            </RevealGroup>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal as="h2" className="h-section">How to start an AMC</Reveal>
          <RevealGroup as="ol" step={0.14} className="relative mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ title, text }, i) => (
              <RevealItem as="li" key={title} className="relative">
                <span className="absolute top-5 left-0 hidden h-0.5 w-[calc(100%+2rem)] bg-[#c5d1e2] lg:block" aria-hidden="true" hidden={i === steps.length - 1} />
                <span className="relative grid size-10 place-items-center rounded-full bg-navy font-display font-bold text-white ring-8 ring-porcelain">{i + 1}</span>
                <h3 className="mt-6 text-lg font-bold">{title}</h3>
                <p className="mt-2 max-w-[34ch]">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section id="quote" className="section bg-white">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)]">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="h-section">Request an AMC quotation</h2>
            <p className="lead mt-5 max-w-[40ch]">Give approximate numbers. The details can be confirmed when we speak.</p>
            <p className="mt-8">Prefer to talk?</p>
            <a href={company.phoneHref} className="link font-display text-xl"><Phone size={20} aria-hidden="true" />{company.phoneDisplay}</a>
          </Reveal>
          <Reveal className="rounded-panel border border-mist bg-white p-6 shadow-card sm:p-10"><QuoteForm /></Reveal>
        </div>
      </section>

      <div className="bg-white">
        <CtaBand title="Not sure an AMC is right for you?" text="Describe your setup and the problems you face. A single repair may be all you need.">
          <Button to="/contact?topic=amc#enquiry" variant="light" arrow>Make an AMC enquiry</Button>
          <Button href={company.phoneHref} variant="ghost" icon={Phone}>{company.phoneDisplay}</Button>
        </CtaBand>
      </div>
    </Page>
  )
}
