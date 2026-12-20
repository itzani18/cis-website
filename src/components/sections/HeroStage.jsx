import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { images } from '../../data/images'
import { ease } from '../../lib/motion'
import { Photo } from '../ui/Photo'

const steps = [
  { label: 'Supply', text: 'Computers, printers, servers and accessories', image: images.workstation },
  { label: 'Set up', text: 'Office IT infrastructure, planned together', image: images.office },
  { label: 'Maintain', text: 'Annual maintenance and on-site support', image: images.serverAisle },
  { label: 'Repair', text: 'Hardware fault finding and repair', image: images.repair },
]
const DURATION = 6

/** Hero visual: what CIS does, as four stops on one circuit trace. Advances by itself until the visitor takes over. */
export function HeroStage() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const running = playing && !reduced

  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => setActive((i) => (i + 1) % steps.length), DURATION * 1000)
    return () => clearTimeout(t)
  }, [active, running])

  const choose = (i) => {
    setActive(i)
    setPlaying(false)
  }
  const { image, text, label } = steps[active]

  return (
    <div>
      <div className="on-dark relative aspect-[4/3] overflow-hidden rounded-panel bg-navy shadow-lift sm:aspect-[16/10] lg:aspect-auto lg:h-[min(56vh,540px)] lg:min-h-[400px]">
        <AnimatePresence initial={false}>
          <motion.div
            key={label} className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 1, ease }}
          >
            <Photo image={image} priority={active === 0} sizes="(min-width: 1024px) 660px, 100vw" />
          </motion.div>
        </AnimatePresence>
        {!reduced && (
          <button
            type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            className="absolute top-4 right-4 grid size-11 sm:top-5 sm:right-5 place-items-center rounded-xl bg-navy/85 text-white transition-[background-color,scale] hover:bg-navy active:scale-95"
          >
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </button>
        )}
        <div className="absolute inset-x-4 bottom-4 flex pr-16 sm:inset-x-5 sm:bottom-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={label} aria-live={playing ? 'off' : 'polite'}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}
              className="rounded-xl bg-white px-4 py-2.5 leading-snug font-medium text-navy shadow-card"
            >
              {text}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <ol className="mt-5 grid grid-cols-4">
        {steps.map((s, i) => {
          const on = i === active
          return (
            <li key={s.label} className="relative">
              <span className="absolute top-[17px] left-0 h-0.5 w-full bg-[#cfd8e4]" aria-hidden="true">
                {i < active && <span className="block h-full bg-steel" />}
                {on && (
                  <motion.span
                    key={`${active}-${running}`} className="block h-full origin-left bg-steel"
                    initial={{ scaleX: running ? 0 : 1 }} animate={{ scaleX: 1 }} transition={{ duration: running ? DURATION : 0, ease: 'linear' }}
                  />
                )}
              </span>
              <button type="button" onClick={() => choose(i)} aria-pressed={on} className="group relative block w-full rounded-md pt-2 pb-2 text-left">
                <span className={`block size-5 rounded-full border-2 transition-all duration-500 ${on ? 'scale-110 border-steel bg-gold shadow-[0_0_0_4px_#f7f9fc]' : i < active ? 'border-steel bg-steel' : 'border-[#9fb0c6] bg-porcelain group-hover:border-steel'}`} />
                <span className={`mt-2 block font-display text-[0.9375rem] font-bold transition-colors sm:text-base ${on ? 'text-navy' : 'text-slate group-hover:text-navy'}`}>{s.label}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
