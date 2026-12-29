import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { Page } from '../components/layout/Page'
import { PhotoStrip } from '../components/sections/PhotoStrip'
import { CtaBand } from '../components/sections/CtaBand'
import { ServiceExplorer } from '../components/sections/ServiceExplorer'
import { ShopBoard } from '../components/sections/ShopBoard'
import { StepStage } from '../components/sections/StepStage'
import { StoreVisit } from '../components/sections/StoreVisit'
import { Button, TextLink } from '../components/ui/Button'
import { Photo } from '../components/ui/Photo'
import { DrawLine, Reveal, RevealGroup, RevealItem, Wipe, Words } from '../components/ui/Reveal'
import { Counter } from '../components/ui/Counter'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { company, yearsInBusiness } from '../data/company'
import { hardware } from '../data/catalogue'
import { whatsappUrl } from '../lib/links'
import { ease, fadeUp, inView, spotlight, stagger } from '../lib/motion'

const audiences = ['Corporate offices and private companies', 'Government departments and institutions', 'Small businesses and local shops', 'Individual customers']

const covered = ['Desktops and laptops', 'Printers and scanners', 'Servers and workstations', 'Networking devices']

const reasons = [
  { title: 'One company for supply and support', text: 'Buy the equipment, have it set up and keep it maintained without passing between different vendors.' },
  { title: 'Support that comes to you', text: 'Technical help is available at your premises as well as at the store.' },
  { title: 'A store you can walk into', text: 'Visit us in New Rajendra Nagar to discuss what you need in person.' },
  { title: 'Work of every size', text: 'From one printer for a shop to equipment for a full office or a government department.' },
]

/** One tick for each year from the founding year to today. */
function YearRuler() {
  const years = Array.from({ length: yearsInBusiness() + 1 }, (_, i) => company.established + i)
  return (
    <div aria-hidden="true" className="shell pb-8">
      <motion.div {...inView} variants={stagger(0.07, 0.3)} className="relative flex h-6 items-end justify-between border-b border-white/30">
        {years.map((y, i) => (
          <motion.span
            key={y} className={`w-px origin-bottom ${i === 0 || i === years.length - 1 ? 'h-6 bg-gold' : 'h-2.5 bg-white/40'}`}
            variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1 } }}
          />
        ))}
        <motion.span
          className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-gold"
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.6, delay: 0.3, ease } } }}
        />
      </motion.div>
      <div className="mt-2 flex justify-between font-mono text-sm text-white/75">
        <span>{years[0]}</span>
        <span>{years.at(-1)}</span>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="on-dark aurora overflow-hidden bg-navy pt-24 lg:pt-32">
      <div className="shell grid items-center gap-x-16 gap-y-12 pt-6 pb-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:pb-16">
        <motion.div variants={stagger(0.09, 0.1)} initial="hidden" animate="show">
          <motion.h1 variants={stagger(0.06)} className="font-display text-[clamp(2.75rem,1.2rem+5.2vw,5.25rem)] leading-[1.02] font-extrabold tracking-[-0.045em] text-white">
            <Words text={`${yearsInBusiness()} years`} className="text-metal" /><Words text="of keeping Raipur’s computers and printers working" />
          </motion.h1>
          <motion.p variants={fadeUp} className="lead mt-6 max-w-[48ch] text-white/85">
            One shop to buy it, set it up, repair it and maintain it. Choudhary Infocom Solution, New Rajendra Nagar, since {company.established}.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact#enquiry" variant="light" arrow>Get a quotation</Button>
            <Button href={company.phoneHref} variant="ghost" icon={Phone}>Call the store</Button>
          </motion.div>
          <motion.p variants={fadeUp} className="mt-4">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="link text-white/85 hover:text-white">
              <WhatsAppIcon size={18} aria-hidden="true" />Or message us on WhatsApp
            </a>
          </motion.p>
        </motion.div>
        <ShopBoard />
      </div>
      <YearRuler />
    </section>
  )
}

function Audiences() {
  return (
    <section aria-label="Who we work with" className="border-b border-mist bg-white">
      <RevealGroup as="ul" step={0.14} className="shell grid sm:grid-cols-2 lg:grid-cols-4">
        {audiences.map((label) => (
          <RevealItem as="li" key={label} className="relative border-mist py-6 font-display text-lg leading-snug font-bold text-navy max-lg:border-b max-lg:last:border-0 lg:border-l lg:px-6 lg:first:border-0 lg:first:pl-0">
            <DrawLine className="top-0 h-[3px] bg-gold" />
            {label}
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}

function Intro() {
  const facts = [
    ['Established', String(company.established)],
    ['In business', <><Counter to={yearsInBusiness()} /> years</>],
    ['Store', 'Shop No. 29, ground floor, RDA Bhakt Mata Karma Complex'],
    ['AMC client references', 'HUDCO and CSEB'],
  ]
  return (
    <section className="section">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <RevealGroup>
          <RevealItem as="h2" className="h-section max-w-[18ch]">Find us opposite Sai Baba Nursing Home</RevealItem>
          <RevealItem as="p" className="lead mt-6 max-w-[54ch]">
            CIS was established in {company.established}. We sell computers, printers, servers and accessories, and we look after them with repairs, on-site support and annual maintenance contracts.
          </RevealItem>
          <RevealItem as="p" className="mt-4 max-w-[54ch]">
            Visit the store, ask for a technician at your premises, or request a quotation for supply and maintenance.
          </RevealItem>
          <RevealItem className="mt-6"><TextLink to="/about">Read about CIS</TextLink></RevealItem>
        </RevealGroup>
        <RevealGroup step={0.14}>
          <dl className="relative pt-0.5">
            <DrawLine className="top-0 h-0.5 bg-navy" />
            {facts.map(([term, value]) => (
              <RevealItem key={term} className="relative grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[180px_minmax(0,1fr)]">
                <dt className="text-slate">{term}</dt>
                <dd className="font-display text-xl leading-snug font-bold text-navy tabular-nums">{value}</dd>
                <DrawLine className="bottom-0 h-px bg-mist" />
              </RevealItem>
            ))}
          </dl>
          <RevealItem as="p" className="mt-3 text-sm text-slate">HUDCO and CSEB are named as client references only and do not indicate a partnership or endorsement.</RevealItem>
        </RevealGroup>
      </div>
    </section>
  )
}

function AmcHighlight() {
  return (
    <section className="section on-dark bg-steel">
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <RevealGroup>
          <RevealItem as="h2" className="h-section text-white">Annual maintenance, agreed once and planned for the year</RevealItem>
          <RevealItem as="p" className="lead mt-5 max-w-[52ch] text-white/90">
            An AMC brings your equipment under one maintenance agreement, with preventive care and breakdown support.
          </RevealItem>
          <RevealItem className="mt-8 flex flex-wrap gap-3">
            <Button to="/amc-it-solutions#quote" variant="light" arrow>Request an AMC quotation</Button>
            <Button to="/amc-it-solutions" variant="ghost">See what is covered</Button>
          </RevealItem>
        </RevealGroup>
        <RevealGroup as="ul" step={0.15} className="self-center overflow-x-clip">
          {covered.map((item) => (
            <motion.li
              key={item} className="relative py-4 font-display text-2xl font-bold text-white"
              variants={{ hidden: { opacity: 0, x: 80 }, show: { opacity: 1, x: 0, transition: { duration: 0.8, ease } } }}
            >
              {item}
              <DrawLine className="bottom-0 h-px bg-gold" />
            </motion.li>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

function ProductsPreview() {
  return (
    <section className="section">
      <div className="shell">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 className="h-section max-w-[18ch]">Hardware for desks, offices and server rooms</h2>
          <TextLink to="/products-services">See all products and services</TextLink>
        </Reveal>
        <ul className="grid gap-4">
          {hardware.map(({ id, title, text, image }) => (
            <motion.li
              key={id} {...inView} className="relative"
              variants={{ hidden: { opacity: 0, x: -56 }, show: { opacity: 1, x: 0, transition: { duration: 0.8, ease } } }}
            >
              <Link to={`/products-services#${id}`} onPointerMove={spotlight} className="luxe on-dark group grid grid-cols-[88px_minmax(0,1fr)_auto] items-center gap-x-5 rounded-card p-4 transition-[border-color,box-shadow] duration-300 sm:grid-cols-[132px_minmax(0,1fr)_auto] sm:gap-x-8">
                <span className="block aspect-[4/3] overflow-hidden rounded-card">
                  <Wipe className="h-full" delay={0.2}><Photo image={{ ...image, alt: '' }} sizes="132px" className="transition-transform duration-700 ease-out-soft group-hover:scale-115" /></Wipe>
                </span>
                <span className="grid gap-x-8 gap-y-1 transition-transform duration-500 ease-out-soft group-hover:translate-x-2 md:grid-cols-2 md:items-center">
                  <h3 className="text-lg leading-snug font-bold sm:text-xl">{title}</h3>
                  <span className="text-white/75 max-md:hidden">{text}</span>
                </span>
                <ArrowRight size={22} className="mr-2 text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <span aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 w-0 bg-gold transition-[width] duration-700 ease-out-soft [li:hover>&]:w-full" />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function WhyCis() {
  return (
    <section className="section">
      <div className="shell">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 className="h-section">Why choose CIS</h2>
          <p className="lead max-w-[40ch]">Equipment only helps when it works. We stay involved after the sale.</p>
        </Reveal>
        <RevealGroup as="ul" className="grid gap-px overflow-hidden rounded-card border border-mist bg-mist md:grid-cols-2">
          {reasons.map(({ title, text }) => (
            <RevealItem as="li" key={title} className="group relative bg-white p-7 transition-colors duration-500 hover:bg-porcelain sm:p-10">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out-soft group-hover:scale-x-100" />
              <span aria-hidden="true" className="mb-6 block size-3 rounded-full bg-gold ring-4 ring-gold/25 transition-[box-shadow] duration-500 group-hover:ring-8" />
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 max-w-[48ch]">{text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <Page title="IT Hardware, Support and AMC in Raipur" description={`Choudhary Infocom Solution (CIS): ${yearsInBusiness()} years of IT hardware supply, repair, on-site support and annual maintenance contracts in Raipur. Established ${company.established}.`}>
      <Hero />
      <Audiences />
      <section className="section on-dark bg-navy">
        <div className="shell">
          <Reveal className="mb-10 grid items-end gap-x-12 gap-y-4 lg:grid-cols-2">
            <h2 className="h-section max-w-[18ch] text-white">From the first box to the last repair</h2>
            <p className="lead max-w-[48ch] text-white/80 lg:justify-self-end">Four jobs, one company. Choose a step, or watch them follow one another.</p>
          </Reveal>
          <Reveal><StepStage /></Reveal>
        </div>
      </section>
      <Intro />
      <section className="section">
        <div className="shell">
          <Reveal className="mb-12 grid items-end gap-x-12 gap-y-4 lg:grid-cols-2">
            <h2 className="h-section max-w-[18ch]">Bring the machine in, or we come to you</h2>
            <p className="lead max-w-[48ch] lg:justify-self-end">Choose a single repair, a visit to your office, or ongoing care for everything you use.</p>
          </Reveal>
          <ServiceExplorer />
        </div>
      </section>
      <AmcHighlight />
      <ProductsPreview />
      <PhotoStrip />
      <WhyCis />
      <StoreVisit />
      <div className="bg-white">
        <CtaBand title="Something stopped working?" text="Tell us what you need in hardware, support or maintenance, and talk it through with CIS.">
          <Button to="/contact#enquiry" variant="light" arrow>Make an enquiry</Button>
          <Button href={company.phoneHref} variant="ghost" icon={Phone}>{company.phoneDisplay}</Button>
        </CtaBand>
      </div>
    </Page>
  )
}
