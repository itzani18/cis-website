import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { ease } from '../../lib/motion'

/** Counts up once when visible. Use only for verified numbers. */
export function Counter({ to, from = 0 }) {
  const ref = useRef(null)
  const visible = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const reduced = useReducedMotion()
  const [value, setValue] = useState(from)

  useEffect(() => {
    if (!visible || reduced) return
    const run = animate(from, to, { duration: 1.6, ease, onUpdate: (v) => setValue(Math.round(v)) })
    return () => run.stop()
  }, [visible, reduced, from, to])

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{reduced ? to : value}</span>
      <span className="sr-only">{to}</span>
    </span>
  )
}
