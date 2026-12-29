import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { ease, spotlight } from '../../lib/motion'
import { Wipe } from '../ui/Reveal'
import { enquiryPath, whatsappUrl } from '../../lib/links'
import { CardTrace } from '../brand/Trace'
import { Button } from '../ui/Button'
import { Photo } from '../ui/Photo'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/** Catalogue card with its own enquiry and WhatsApp actions. `horizontal` puts the photo beside the text. */
export function ProductCard({ item, horizontal = false, sizes = '(min-width: 1024px) 420px, 100vw' }) {
  const { id, title, text, points, image, icon: Icon, href } = item
  return (
    <article id={id} onPointerMove={spotlight} className={`card luxe on-dark flex h-full flex-col ${horizontal ? 'md:flex-row' : ''}`}>
      <div className={`zoom relative shrink-0 overflow-hidden ${horizontal ? 'h-56 md:h-auto md:w-[42%]' : 'h-56 sm:h-64'}`}>
        <Wipe className="absolute inset-0"><Photo image={image} sizes={sizes} /></Wipe>
        <span aria-hidden="true" className="sheen" />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start gap-3.5">
          <motion.span
            aria-hidden="true" className="mt-0.5 shrink-0 text-gold"
            variants={{ hidden: { scale: 0, rotate: -45 }, show: { scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 260, damping: 16, delay: 0.45 } } }}
          >
            <Icon size={26} strokeWidth={1.6} />
          </motion.span>
          <h3 className="text-[1.3125rem] leading-snug font-bold">{title}</h3>
        </div>
        <p className="mt-3">{text}</p>
        {points && (
          <ul className="mt-4 space-y-1.5">
            {points.map((p, i) => (
              <motion.li
                key={p} className="flex gap-2.5 text-white/90"
                variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.5 + i * 0.1, ease } } }}
              >
                <Check size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />{p}
              </motion.li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-7 pb-2">
          <Button to={enquiryPath(id)} size="sm" variant="light" arrow aria-label={`Enquire about ${title}`}>Enquire</Button>
          <a
            href={whatsappUrl(`Hello CIS, I would like to enquire about: ${title}.`)} target="_blank" rel="noopener noreferrer"
            aria-label={`Ask about ${title} on WhatsApp`} title="Ask on WhatsApp"
            className="grid size-11 place-items-center rounded-[10px] border border-white/30 text-white transition-[color,background-color,border-color,scale] duration-300 hover:border-gold hover:bg-gold hover:text-navy active:scale-95"
          >
            <WhatsAppIcon size={20} />
          </a>
          {href && <Button to={href} size="sm" variant="ghost">See AMC details</Button>}
        </div>
      </div>
      <CardTrace />
    </article>
  )
}
