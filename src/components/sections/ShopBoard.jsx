import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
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
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[480px]">
      <motion.svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full" initial="hidden" animate="show">
        {pads.map(({ d, label }, i) => (
          <motion.path
            key={label} d={d} stroke="#e2a23b" strokeWidth="3"
            variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.9, delay: 0.5 + i * 0.12, ease } } }}
          />
        ))}
      </motion.svg>

      <div className="absolute inset-[27%]">
        {/* chip legs */}
        <span aria-hidden="true" className="absolute inset-x-[12%] -inset-y-2.5 bg-[repeating-linear-gradient(90deg,#9ccfb7_0_6px,transparent_6px_18px)] opacity-60" />
        <span aria-hidden="true" className="absolute inset-y-[12%] -inset-x-2.5 bg-[repeating-linear-gradient(0deg,#9ccfb7_0_6px,transparent_6px_18px)] opacity-60" />
        <p className="relative flex h-full flex-col items-center justify-center rounded-card bg-silk text-center text-board">
          <span className="font-display text-[clamp(3.5rem,13vw,6.5rem)] leading-[0.9] font-extrabold tracking-[-0.06em] tabular-nums">{yearsInBusiness()}</span>
          <span className="mt-1 font-semibold">years</span>
          <span className="font-mono text-sm text-slate">since {company.established}</span>
        </p>
      </div>

      <ul>
        {pads.map(({ label, text, to, at }) => (
          <li key={label} className={`absolute w-[40%] ${at}`}>
            <Link to={to} className="flex h-16 flex-col justify-center rounded-card border border-white/25 bg-board-soft px-4 transition-colors hover:border-copper focus-visible:border-copper">
              <span className="font-display text-lg leading-tight font-bold text-white">{label}</span>
              <span className="truncate text-[0.8125rem] text-white/70">{text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
