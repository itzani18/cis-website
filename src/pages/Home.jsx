import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Building2, Handshake, Landmark, MapPinCheck, Phone, Store, UserRound } from 'lucide-react'
import { Page } from '../components/layout/Page'
import { CtaBand } from '../components/sections/CtaBand'
import { HeroStage } from '../components/sections/HeroStage'
import { ServiceExplorer } from '../components/sections/ServiceExplorer'
import { CardTrace } from '../components/brand/Trace'
import { Button, TextLink } from '../components/ui/Button'
import { Counter } from '../components/ui/Counter'
import { Photo } from '../components/ui/Photo'
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal'
import { company, yearsInBusiness } from '../data/company'
import { hardware } from '../data/catalogue'
import { images } from '../data/images'
import { ease, fadeUp, stagger } from '../lib/motion'

const headline = ['Technology', 'That Keeps', 'Your Business', 'Moving.']

const audiences = [
  { icon: Building2, label: 'Corporate offices and private companies' },
  { icon: Landmark, label: 'Government departments and institutions' },
  { icon: Store, label: 'Small businesses and local shops' },
  { icon: UserRound, label: 'Individual customers' },
]

const reasons = [
  { icon: Handshake, title: 'One company for supply and support', text: 'Buy the equipment, have it set up and keep it maintained without passing between different vendors.' },
  { icon: MapPinCheck, title: 'Support that comes to you', text: 'Technical help is available at your premises as well as at the store.' },
  { icon: Store, title: 'A store you can walk into', text: 'Visit us in New Rajendra Nagar to discuss what you need in person.' },
  { icon: Building2, title: 'Work of every size', text: 'From one printer for a shop to equipment for a full office or a government department.' },
]

function Hero() {
  return (
    <section className="shell pt-28 pb-16 lg:pt-32 lg:pb-20">
      <div className="grid items-center gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
        <motion.div variants={stagger(0.09, 0.1)} initial="hidden" animate="show">
          <h1 className="h-display" aria-label={headline.join(' ')}>
            {headline.map((line) => (
              <span key={line} aria-hidden="true" className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <motion.span className="block" variants={{ hidden: { y: '115%' }, show: { y: 0, transition: { duration: 0.9, ease } } }}>{line}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p variants={fadeUp} className="lead mt-6 max-w-[46ch]">
            Choudhary Infocom Solution supplies IT hardware, sets up office infrastructure and provides technical support for businesses, institutions and individuals in Raipur.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Button to="/products-services" arrow>Explore Our Solutions</Button>
            <Button to="/contact" variant="outline">Contact Our Team</Button>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.25, ease }}>
          <HeroStage />
        </motion.div>
      </div>
    </section>
  )
}

function Audiences() {
  return (
    <section aria-label="Who we work with" className="border-y border-mist bg-white">
      <RevealGroup as="ul" className="shell grid gap-x-8 gap-y-5 py-9 sm:grid-cols-2 lg:grid-cols-4">
        {audiences.map(({ icon: Icon, label }) => (
          <RevealItem as="li" key={label} className="flex items-center gap-4 font-medium text-navy">
            <Icon size={28} strokeWidth={1.5} className="shrink-0 text-steel" aria-hidden="true" />
            <span className="leading-snug">{label}</span>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}

function Intro() {
  return (
    <section className="section bg-white">
      <div className="shell grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="aspect-[5/4] overflow-hidden rounded-panel"><Photo image={images.brightOffice} sizes="(min-width: 1024px) 600px, 100vw" /></div>
          <div className="absolute right-4 -bottom-8 rounded-card bg-navy px-7 py-5 text-white shadow-lift sm:right-8">
            <p className="font-display text-5xl leading-none font-bold tracking-tight"><Counter to={yearsInBusiness()} /></p>
            <p className="mt-2 text-white/85">years in business, since {company.established}</p>
          </div>
        </Reveal>
        <RevealGroup className="pt-6 lg:pt-0">
          <RevealItem as="h2" className="h-section">A Raipur company for the whole life of your IT equipment</RevealItem>
          <RevealItem as="p" className="lead mt-6 max-w-[58ch]">
            CIS was established in {company.established}. We sell computers, printers, servers and accessories, and we look after them with repairs, on-site support and annual maintenance contracts.
          </RevealItem>
          <RevealItem as="p" className="mt-4 max-w-[58ch]">
            Visit the store, ask for a technician at your premises, or request a quotation for supply and maintenance.
          </RevealItem>
          <RevealItem className="mt-6"><TextLink to="/about">Read about CIS</TextLink></RevealItem>
        </RevealGroup>
      </div>
    </section>
  )
}

function ProductsPreview() {
  const spans = ['lg:col-span-3', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-2', 'sm:col-span-2 lg:col-span-2']
  return (
    <section className="section">
      <div className="shell">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 className="h-section max-w-[17ch]">Hardware for desks, offices and server rooms</h2>
          <TextLink to="/products-services">See all products and services</TextLink>
        </Reveal>
        <RevealGroup as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {hardware.map(({ id, title, image }, i) => (
            <RevealItem as="li" key={id} className={spans[i]}>
              <Link to={`/products-services#${id}`} className="card group block h-full">
                <div className={`zoom overflow-hidden ${i < 2 ? 'h-60 lg:h-72' : 'h-52'}`}><Photo image={{ ...image, alt: '' }} sizes="(min-width: 1024px) 620px, 100vw" /></div>
                <div className="flex items-center justify-between gap-4 px-6 pt-5 pb-7">
                  <h3 className="text-lg leading-snug font-bold">{title}</h3>
                  <ArrowRight size={20} className="shrink-0 text-steel transition-transform duration-400 ease-out-soft group-hover:translate-x-1.5" aria-hidden="true" />
                </div>
                <CardTrace />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

function WhyCis() {
  return (
    <section className="section bg-white">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="h-section">Why choose CIS</h2>
          <p className="lead mt-5 max-w-[38ch]">Equipment only helps when it works. We stay involved after the sale.</p>
          <Button to="/contact" variant="outline" arrow className="mt-8">Contact Our Team</Button>
        </Reveal>
        <RevealGroup as="ul" step={0.12}>
          {reasons.map(({ icon: Icon, title, text }) => (
            <RevealItem as="li" key={title} className="group grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 border-b border-mist py-8 first:pt-0 last:border-0 last:pb-0">
              <span className="grid size-14 place-items-center rounded-2xl bg-porcelain text-steel transition-colors duration-500 group-hover:bg-navy group-hover:text-gold">
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 max-w-[56ch]">{text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

function AmcHighlight() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy">
      <div className="relative grid lg:grid-cols-2">
        <div className="shell section lg:mr-0 lg:max-w-[652px] lg:pr-16">
          <RevealGroup>
            <RevealItem as="h2" className="h-section text-white">Annual maintenance, agreed once and planned for the year</RevealItem>
            <RevealItem as="p" className="lead mt-5 text-white/85">
              An AMC brings your desktops, laptops, printers, servers and networking under one maintenance agreement, with preventive care and breakdown support.
            </RevealItem>
            <RevealItem className="mt-8 flex flex-wrap gap-3">
              <Button to="/amc-it-solutions#quote" variant="light" arrow>Request an AMC quotation</Button>
              <Button to="/amc-it-solutions" variant="ghost">See what is covered</Button>
            </RevealItem>
          </RevealGroup>
        </div>
        <div className="relative h-72 sm:h-96 lg:h-auto"><div className="absolute inset-0"><Photo image={images.network} sizes="(min-width: 1024px) 50vw, 100vw" /></div></div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <Page title="IT Hardware, Support and AMC in Raipur" description="Choudhary Infocom Solution (CIS) supplies IT hardware and provides repair, on-site technical support and annual maintenance contracts in Raipur, Chhattisgarh. Established 2012.">
      <Hero />
      <Audiences />
      <Intro />
      <section className="section">
        <div className="shell">
          <Reveal className="mb-12 grid items-end gap-x-12 gap-y-4 lg:grid-cols-2">
            <h2 className="h-section max-w-[16ch]">Services that keep equipment working</h2>
            <p className="lead max-w-[48ch] lg:justify-self-end">Choose a single repair, a visit to your office, or ongoing care for everything you use.</p>
          </Reveal>
          <ServiceExplorer />
        </div>
      </section>
      <AmcHighlight />
      <ProductsPreview />
      <WhyCis />
      <div className="bg-white">
        <CtaBand title="Tell us what your business needs" text="Share your requirement for hardware, support or maintenance, and talk it through with CIS.">
          <Button to="/contact#enquiry" variant="light" arrow>Make an enquiry</Button>
          <Button href={company.phoneHref} variant="ghost" icon={Phone}>{company.phoneDisplay}</Button>
        </CtaBand>
      </div>
    </Page>
  )
}
