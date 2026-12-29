import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useSpring } from 'framer-motion'
import { Counter } from '../ui/Counter'
import { company, yearsInBusiness } from '../../data/company'
import { ease } from '../../lib/motion'

const pads = [
  { label: 'Supply', text: 'Hardware', to: '/products-services', at: 'top-0 left-0', d: 'M80 62V110L150 180H170' },
  { label: 'Set up', text: 'Office IT', to: '/products-services#infrastructure-setup', at: 'top-0 right-0', d: 'M320 62V110L250 180H230' },
  { label: 'Maintain', text: 'AMC, on-site', to: '/amc-it-solutions', at: 'bottom-0 left-0', d: 'M80 338V290L150 220H170' },
  { label: 'Repair', text: 'Fault finding', to: '/products-services#repair-maintenance', at: 'bottom-0 right-0', d: 'M320 338V290L250 220H230' },
]

/** Hero visual: the four jobs CIS does, wired to one chip that carries its years in business. */
export function ShopBoard() {
  const reduced = useReducedMotion()
  const rotateX = useSpring(0, { stiffness: 120, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 120, damping: 18 })

  // The board leans toward the mouse; touch and reduced-motion visitors get it flat.
  const tilt = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 10)
    rotateX.set((0.5 - (e.clientY - r.top) / r.height) * 10)
  }
  const flat = () => { rotateX.set(0); rotateY.set(0) }

  return (
    <motion.div
      onPointerMove={tilt} onPointerLeave={flat} style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="relative mx-auto aspect-square w-full max-w-[480px]"
    >
      <motion.svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full" initial="hidden" animate="show">
        {pads.map(({ d, label }, i) => (
          <motion.path
            key={label} d={d} stroke="#e2a23b" strokeWidth="3"
            variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.9, delay: 0.5 + i * 0.12, ease } } }}
          />
        ))}
        {/* current running between each job and the chip */}
        {pads.map(({ d, label }, i) => (
          <path key={label} d={d} pathLength="1" className="signal" style={{ animationDelay: `${1.6 + i * 0.55}s` }} />
        ))}
      </motion.svg>

      <motion.div
        initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.25, ease }}
        className="absolute inset-[27%]"
      >
        <span aria-hidden="true" className="chip-glow absolute inset-0 rounded-card" />
        {/* chip legs */}
        <span aria-hidden="true" className="absolute inset-x-[12%] -inset-y-2.5 bg-[repeating-linear-gradient(90deg,#9ccfb7_0_6px,transparent_6px_18px)] opacity-60" />
        <span aria-hidden="true" className="absolute inset-y-[12%] -inset-x-2.5 bg-[repeating-linear-gradient(0deg,#9ccfb7_0_6px,transparent_6px_18px)] opacity-60" />
        <p className="relative flex h-full flex-col items-center justify-center rounded-card bg-silk text-center text-board">
          <span className="font-display text-[clamp(3.5rem,13vw,6.5rem)] leading-[0.9] font-extrabold tracking-[-0.06em] tabular-nums"><Counter to={yearsInBusiness()} /></span>
          <span className="mt-1 font-semibold">years</span>
          <span className="font-mono text-sm text-slate">since {company.established}</span>
        </p>
      </motion.div>

      <ul>
        {pads.map(({ label, text, to, at }, i) => (
          <motion.li
            key={label} className={`absolute w-[40%] ${at}`}
            initial={{ opacity: 0, x: i % 2 ? 40 : -40, y: i < 2 ? -24 : 24 }} animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 + i * 0.12, ease }}
          >
            <Link to={to} className="flex h-16 flex-col justify-center rounded-card border border-white/25 bg-board-soft px-4 transition-colors hover:border-copper focus-visible:border-copper">
              <span className="font-display text-lg leading-tight font-bold text-white">{label}</span>
              <span className="truncate text-[0.8125rem] text-white/70">{text}</span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}
