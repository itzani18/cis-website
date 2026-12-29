import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { ease } from '../../lib/motion'
import { whatsappUrl } from '../../lib/links'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

export function FloatingActions() {
  const { scrollY } = useScroll()
  const reduced = useReducedMotion()
  const [far, setFar] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setFar(y > 700))

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-center gap-3 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {far && (
          <motion.button
            type="button" aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
            whileHover={{ y: -3 }} whileTap={{ scale: 0.94 }} transition={{ duration: 0.3, ease }}
            className="grid size-12 place-items-center rounded-full border border-mist bg-white text-navy shadow-card transition-colors hover:border-steel hover:text-steel"
          >
            <ArrowUp size={20} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
      <motion.a
        href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat with CIS on WhatsApp"
        initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1, duration: 0.5, ease }}
        whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }}
        className="grid size-14 place-items-center rounded-full bg-[#128C4B] text-white shadow-lift ring-4 ring-white/70"
      >
        <WhatsAppIcon size={28} />
      </motion.a>
    </div>
  )
}
