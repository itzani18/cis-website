import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Layers, Monitor, Printer, Server } from 'lucide-react'
import { images } from '../../data/images'
import { ease } from '../../lib/motion'
import { Photo } from '../ui/Photo'

const areas = [
  { icon: Monitor, tab: 'Desktops and laptops', title: 'Desktop and laptop maintenance', image: images.desk, text: 'Care for the computers your team uses every day, so small faults are found before they stop work.', points: ['Hardware checks and cleaning', 'Fault finding and repair', 'Operating system and software assistance'] },
  { icon: Printer, tab: 'Printers and scanners', title: 'Printer and scanner maintenance', image: images.printer, text: 'Upkeep for shared and individual document equipment, where wear and paper handling cause most interruptions.', points: ['Cleaning and condition checks', 'Print, scan and feed problems', 'Connection to computers and the office network'] },
  { icon: Server, tab: 'Servers and networking', title: 'Server and networking support', image: images.network, text: 'Support for the equipment that everyone in the office depends on at the same time.', points: ['Server hardware checks', 'Network device and cabling checks', 'Connectivity fault finding'] },
  { icon: Layers, tab: 'Complete infrastructure', title: 'Complete IT hardware maintenance', image: images.servers, text: 'One agreement for all of the above, so there is a single point of contact for your IT hardware.', points: ['Computers, printers, servers and networking together', 'One equipment list and one agreement', 'Preventive and breakdown maintenance combined'] },
]

/** Accessible tabs: arrow keys move between areas of cover. */
export function CoverageTabs() {
  const [active, setActive] = useState(0)
  const id = useId()
  const tabs = useRef([])
  const area = areas[active]

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + areas.length) % areas.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[330px_minmax(0,1fr)]">
      <div role="tablist" aria-label="Equipment covered" onKeyDown={onKeyDown} className="grid gap-2 sm:grid-cols-2 lg:flex lg:flex-col">
        {areas.map(({ icon: Icon, tab }, i) => {
          const on = i === active
          return (
            <button
              key={tab} ref={(el) => { tabs.current[i] = el }} type="button" role="tab" id={`${id}-tab-${i}`}
              aria-selected={on} aria-controls={`${id}-panel`} tabIndex={on ? 0 : -1} onClick={() => setActive(i)}
              className={`relative flex min-h-16 flex-1 items-center gap-4 rounded-2xl border px-5 text-left font-display font-bold transition-colors duration-400 active:scale-[.985] lg:text-lg ${on ? 'border-board text-white' : 'border-mist bg-white text-board hover:border-pine'}`}
            >
              {on && <motion.span layoutId="coverage" transition={{ duration: 0.5, ease }} className="absolute -inset-px rounded-2xl bg-board" />}
              <Icon size={25} strokeWidth={1.6} className={`relative shrink-0 transition-colors ${on ? 'text-copper' : 'text-pine'}`} aria-hidden="true" />
              <span className="relative">{tab}</span>
            </button>
          )
        })}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} tabIndex={0} className="overflow-hidden rounded-card border border-mist bg-white shadow-card">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10, transition: { duration: 0.15 } }} transition={{ duration: 0.45, ease }} className="grid md:min-h-[440px] md:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]">
            <div className="p-7 sm:p-10">
              <h3 className="text-2xl leading-tight font-bold sm:text-[1.75rem]">{area.title}</h3>
              <p className="mt-4">{area.text}</p>
              <p className="mt-7 font-semibold text-board">Work can include</p>
              <ul className="mt-3 space-y-2.5">
                {area.points.map((p) => <li key={p} className="flex gap-3"><Check size={20} className="mt-[3px] shrink-0 text-pine" aria-hidden="true" />{p}</li>)}
              </ul>
            </div>
            <div className="relative min-h-60"><div className="absolute inset-0"><Photo image={area.image} sizes="(min-width: 768px) 420px, 100vw" /></div></div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
