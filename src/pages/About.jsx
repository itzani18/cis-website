import { Building2, Eye, MapPin, Phone, Store, Target, Truck, Wrench } from 'lucide-react'
import { motion } from 'framer-motion'
import { Page } from '../components/layout/Page'
import { CtaBand } from '../components/sections/CtaBand'
import { PageIntro } from '../components/sections/PageIntro'
import { Button, TextLink } from '../components/ui/Button'
import { Photo } from '../components/ui/Photo'
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal'
import { company } from '../data/company'
import { images } from '../data/images'
import { ease } from '../lib/motion'

const ways = [
  { icon: Store, title: 'At our store', text: 'Walk in to discuss equipment, accessories or a repair.' },
  { icon: Wrench, title: 'At your premises', text: 'On-site technical support where your equipment is used.' },
  { icon: Truck, title: 'Supply and delivery', text: 'Hardware supplied for single needs and for whole offices.' },
  { icon: Building2, title: 'By agreement', text: 'AMC and quotations for ongoing or larger requirements.' },
]

const values = [
  { title: 'Honest advice', text: 'We recommend equipment and maintenance that suit the work, and explain why.' },
  { title: 'Responsibility after the sale', text: 'Supplying hardware and supporting it belong together.' },
  { title: 'Clear communication', text: 'Customers should understand what is being done to their equipment and what it involves.' },
  { title: 'Respect for every customer', text: 'An individual with one laptop deserves the same care as a large office.' },
]

/** Only verified points belong here. Add entries as CIS confirms them. */
const timeline = [
  { when: String(company.established), title: 'CIS is established', text: 'Choudhary Infocom Solution begins business in Raipur, Chhattisgarh.' },
  { when: 'Today', title: 'Hardware, support and AMC together', text: 'CIS supplies IT hardware and provides repair, on-site support, office IT setup and annual maintenance contracts.' },
]

export default function About() {
  return (
    <Page title="About Us" description="Choudhary Infocom Solution is an IT hardware, infrastructure and technical support company in Raipur, Chhattisgarh, established in 2012.">
      <PageIntro title={`Looking after IT equipment in Raipur since ${company.established}`}>
        Choudhary Infocom Solution, known as CIS, is an IT hardware and technical support company serving businesses, government institutions and individual customers.
      </PageIntro>
      <div className="shell mt-12 lg:mt-16">
        <motion.div initial={{ clipPath: 'inset(12% 8% 0% 8% round 28px)', opacity: 0 }} animate={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1 }} transition={{ duration: 1.1, delay: 0.25, ease }} className="h-[300px] sm:h-[400px] lg:h-[500px]">
          <Photo image={images.office} priority sizes="(min-width: 1304px) 1240px, 100vw" />
        </motion.div>
      </div>

      <section className="section">
        <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <RevealGroup>
            <RevealItem as="h2" className="h-section">What we do, and how we work</RevealItem>
            <RevealItem as="p" className="lead mt-6 max-w-[56ch]">
              Our work covers the full path of business hardware: choosing it, supplying it, setting it up, and repairing and maintaining it through use.
            </RevealItem>
            <RevealItem as="p" className="mt-4 max-w-[56ch]">
              That includes desktops, laptops, printers, scanners, photocopiers, servers, workstations, accessories and software, along with the technical support behind them.
            </RevealItem>
            <RevealItem className="mt-6"><TextLink to="/products-services">See products and services</TextLink></RevealItem>
          </RevealGroup>
          <RevealGroup as="ul" className="grid gap-px overflow-hidden rounded-card border border-mist bg-mist sm:grid-cols-2">
            {ways.map(({ icon: Icon, title, text }) => (
              <RevealItem as="li" key={title} className="group bg-white p-7">
                <Icon size={30} strokeWidth={1.5} className="text-steel transition-transform duration-500 ease-out-soft group-hover:-translate-y-1" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-1.5">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="on-dark section bg-navy">
        <RevealGroup className="shell grid gap-x-16 gap-y-14 md:grid-cols-2">
          {[
            { icon: Target, title: 'Our mission', text: 'To keep our customers’ work moving by supplying suitable IT equipment and supporting it dependably.' },
            { icon: Eye, title: 'Our vision', text: 'To be the IT hardware and support company that organisations and individuals in Chhattisgarh turn to first.' },
          ].map(({ icon: Icon, title, text }) => (
            <RevealItem key={title}>
              <Icon size={36} strokeWidth={1.4} className="text-gold" aria-hidden="true" />
              <h2 className="mt-6 text-xl font-bold text-white">{title}</h2>
              <p className="mt-3 max-w-[30ch] font-display text-2xl leading-snug font-medium tracking-tight text-white/95 lg:text-[1.75rem]">{text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="section bg-white">
        <div className="shell">
          <Reveal as="h2" className="h-section">What we hold to</Reveal>
          <RevealGroup as="ul" className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ title, text }) => (
              <RevealItem as="li" key={title} className="group relative border-t border-[#c5d1e2] pt-6">
                <span className="absolute -top-[5px] left-0 size-[9px] rounded-full bg-steel transition-[background-color,translate] duration-500 ease-out-soft group-hover:translate-x-6 group-hover:bg-gold" aria-hidden="true" />
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal as="h2" className="h-section">From {company.established} to today</Reveal>
          <ol className="relative mt-14 grid gap-12 md:grid-cols-2 md:gap-0">
            <motion.span
              aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: '0px 0px -20% 0px' }} transition={{ duration: 1.4, ease }}
              className="absolute top-[11px] left-0 hidden h-0.5 w-full origin-left bg-steel md:block"
            />
            <span aria-hidden="true" className="absolute top-3 bottom-0 left-[11px] w-0.5 bg-[#c5d1e2] md:hidden" />
            {timeline.map(({ when, title, text }, i) => (
              <Reveal as="li" key={when} className="relative pl-12 md:pr-12 md:pl-0">
                <span className={`absolute top-0 left-0 size-6 rounded-full border-[3px] border-steel md:static md:block ${i === timeline.length - 1 ? 'bg-gold' : 'bg-porcelain'}`} aria-hidden="true" />
                <p className="font-display text-5xl leading-none font-bold tracking-tight text-navy md:mt-8 lg:text-6xl">{when}</p>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 max-w-[48ch]">{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Come and talk to us" text="Visit the store in New Rajendra Nagar, or call to discuss what you need.">
        <Button to="/contact" variant="light" icon={MapPin}>Find the store</Button>
        <Button href={company.phoneHref} variant="ghost" icon={Phone}>{company.phoneDisplay}</Button>
      </CtaBand>
    </Page>
  )
}
