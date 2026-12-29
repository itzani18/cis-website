import { motion } from 'framer-motion'
import { fadeUp, stagger } from '../../lib/motion'
import { Words } from '../ui/Reveal'

/** Opening block for light inner pages: title on the left, lead text on the right. */
export function PageIntro({ title, children, below }) {
  return (
    <motion.section variants={stagger(0.1, 0.1)} initial="hidden" animate="show" className="shell pt-32 lg:pt-44">
      <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <motion.h1 variants={stagger(0.07)} className="h-display">{typeof title === 'string' ? <Words text={title} /> : title}</motion.h1>
        <motion.div variants={fadeUp} className="lead max-w-[54ch] lg:pb-2">{children}</motion.div>
      </div>
      {below && <motion.div variants={fadeUp}>{below}</motion.div>}
    </motion.section>
  )
}
