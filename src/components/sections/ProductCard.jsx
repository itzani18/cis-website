import { Check } from 'lucide-react'
import { enquiryPath, whatsappUrl } from '../../lib/links'
import { CardTrace } from '../brand/Trace'
import { Button } from '../ui/Button'
import { Photo } from '../ui/Photo'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/** Catalogue card with its own enquiry and WhatsApp actions. `horizontal` puts the photo beside the text. */
export function ProductCard({ item, horizontal = false, sizes = '(min-width: 1024px) 420px, 100vw' }) {
  const { id, title, text, points, image, icon: Icon, href } = item
  return (
    <article id={id} className={`card flex h-full flex-col ${horizontal ? 'md:flex-row' : ''}`}>
      <div className={`zoom relative shrink-0 overflow-hidden ${horizontal ? 'h-56 md:h-auto md:w-[42%]' : 'h-56 sm:h-64'}`}>
        <div className="absolute inset-0"><Photo image={image} sizes={sizes} /></div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start gap-3.5">
          <Icon size={26} strokeWidth={1.6} className="mt-0.5 shrink-0 text-steel" aria-hidden="true" />
          <h3 className="text-[1.3125rem] leading-snug font-bold">{title}</h3>
        </div>
        <p className="mt-3">{text}</p>
        {points && (
          <ul className="mt-4 space-y-1.5">
            {points.map((p) => (
              <li key={p} className="flex gap-2.5 text-navy"><Check size={18} className="mt-1 shrink-0 text-steel" aria-hidden="true" />{p}</li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-7 pb-2">
          <Button to={enquiryPath(id)} size="sm" arrow aria-label={`Enquire about ${title}`}>Enquire</Button>
          <a
            href={whatsappUrl(`Hello CIS, I would like to enquire about: ${title}.`)} target="_blank" rel="noopener noreferrer"
            aria-label={`Ask about ${title} on WhatsApp`} title="Ask on WhatsApp"
            className="grid size-11 place-items-center rounded-[10px] border border-[#c3ccd8] text-navy transition-[color,background-color,border-color,scale] duration-300 hover:border-steel hover:bg-steel hover:text-white active:scale-95"
          >
            <WhatsAppIcon size={20} />
          </a>
          {href && <Button to={href} size="sm" variant="outline">See AMC details</Button>}
        </div>
      </div>
      <CardTrace />
    </article>
  )
}
