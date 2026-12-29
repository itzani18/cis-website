import { Fragment } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ease, fadeUp, inView, stagger } from '../../lib/motion'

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

/** A rule that draws itself when its RevealGroup or RevealItem appears. */
export function DrawLine({ className = '' }) {
  return (
    <motion.span
      aria-hidden="true" className={`absolute left-0 block w-full origin-left ${className}`}
      variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, delay: 0.15, ease } } }}
    />
  )
}

/** Uncovers a photograph from left to right. Follows the hidden/show state of its parent. */
export function Wipe({ className = '', delay = 0.1, children }) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { clipPath: 'inset(0% 100% 0% 0%)', scale: 1.15 },
        show: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, transition: { duration: 1.1, delay, ease } },
      }}
    >
      {children}
    </motion.div>
  )
}

/** Headline whose words rise into place one after another. Sits inside a parent that drives hidden/show. */
export function Words({ text, className = '' }) {
  return text.split(' ').map((word, i) => (
    <Fragment key={i}>
      <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
        <motion.span
          className={`inline-block ${className}`}
          variants={{ hidden: { y: '115%' }, show: { y: 0, transition: { duration: 0.8, ease } } }}
        >
          {word}
        </motion.span>
      </span>{' '}
    </Fragment>
  ))
}

export function RevealItem({ as = 'div', children, ...props }) {
  const Tag = motion[as]
  return <Tag variants={fadeUp} {...props}>{children}</Tag>
}
