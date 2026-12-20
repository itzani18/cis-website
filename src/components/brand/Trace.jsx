import { motion } from 'framer-motion'
import { ease } from '../../lib/motion'

/** Hover accent at the foot of a card. CSS in index.css draws it. */
export function CardTrace() {
  return (
    <svg className="trace pointer-events-none absolute right-0 bottom-0 h-9 w-24" viewBox="0 0 128 48" fill="none" aria-hidden="true">
      <path d="M128 30H72L56 46H0" pathLength="1" stroke="#315C9B" strokeWidth="2.5" />
      <circle cx="72" cy="30" r="5" fill="#C6A66B" />
    </svg>
  )
}

const lines = [
  { d: 'M640 60H430L350 140H210', end: [210, 140] },
  { d: 'M640 120H470L370 220H120', end: [120, 220] },
  { d: 'M640 180H510L410 280H260', end: [260, 280] },
  { d: 'M640 240H550L460 330H330', end: [330, 330] },
]

/** Large decorative circuit lines for dark panels, drawn as they scroll into view. */
export function PanelTrace({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 640 380" fill="none" aria-hidden="true" preserveAspectRatio="xMaxYMid meet"
      className={`pointer-events-none absolute inset-y-0 right-0 h-full ${className}`}
      initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
    >
      {lines.map(({ d, end }, i) => (
        <g key={d}>
          <motion.path
            d={d} stroke="#fff" strokeOpacity=".2" strokeWidth="2"
            variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 1.4, delay: i * 0.14, ease } } }}
          />
          <motion.circle
            cx={end[0]} cy={end[1]} r="6" fill={i === 1 ? '#C6A66B' : '#8CA3C4'}
            variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { delay: 1 + i * 0.14, duration: 0.4 } } }}
          />
        </g>
      ))}
    </motion.svg>
  )
}
