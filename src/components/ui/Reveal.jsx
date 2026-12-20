import { motion } from 'framer-motion'
import { fadeUp, inView, stagger } from '../../lib/motion'

/** Fades and lifts its content in once, on scroll. */
export function Reveal({ as = 'div', children, ...props }) {
  const Tag = motion[as]
  return <Tag variants={fadeUp} {...inView} {...props}>{children}</Tag>
}

/** Parent of a staggered set. Pair with RevealItem. */
export function RevealGroup({ as = 'div', step, children, ...props }) {
  const Tag = motion[as]
  return <Tag variants={stagger(step)} {...inView} {...props}>{children}</Tag>
}

export function RevealItem({ as = 'div', children, ...props }) {
  const Tag = motion[as]
  return <Tag variants={fadeUp} {...props}>{children}</Tag>
}
