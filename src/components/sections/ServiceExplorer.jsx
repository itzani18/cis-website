import { useState } from 'react'
import { motion } from 'framer-motion'
import { services } from '../../data/catalogue'
import { enquiryPath } from '../../lib/links'
import { RevealGroup } from '../ui/Reveal'
import { cardIn, ease } from '../../lib/motion'
import { Photo } from '../ui/Photo'
import { TextLink } from '../ui/Button'

/** Four service cards. On wide screens the chosen card opens to show its photograph. */
export function ServiceExplorer() {
  const [active, setActive] = useState(0)
  return (
    <RevealGroup as="ul" className="grid gap-4 sm:grid-cols-2 xl:flex xl:h-[440px]">
      {services.map(({ id, icon: Icon, title, text, image, href }, i) => {
        const on = i === active
        return (
          <motion.li
            key={id} variants={cardIn} custom={i * 0.14}
            whileHover={{ y: -8, transition: { duration: 0.35, ease } }}
            onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
            className={`relative min-h-[320px] overflow-hidden rounded-card border bg-white transition-[flex-grow,background-color,border-color,box-shadow] duration-700 ease-out-soft xl:min-h-0 xl:basis-0 ${
              on ? 'xl:grow-[1.75] xl:border-board xl:shadow-lift' : 'xl:grow'
            } border-mist`}
          >
            <div className={`absolute inset-0 hidden bg-board transition-opacity duration-700 xl:block ${on ? 'opacity-100' : 'opacity-0'}`}>
              <div className={`h-full transition-transform duration-[1.2s] ease-out-soft ${on ? 'scale-100' : 'scale-110'}`}>
                <Photo image={{ ...image, alt: '' }} sizes="(min-width: 1280px) 560px, 1px" className="opacity-35" />
              </div>
            </div>
            <div className={`relative flex h-full flex-col p-7 transition-colors duration-500 ${on ? 'xl:text-white' : ''}`}>
              <motion.span aria-hidden="true" className="self-start" animate={on ? { rotate: [0, -12, 8, 0], scale: [1, 1.2, 1] } : { rotate: 0, scale: 1 }} transition={{ duration: 0.7, ease }}>
                <Icon size={34} strokeWidth={1.5} className={`transition-colors duration-500 ${on ? 'text-pine xl:text-copper' : 'text-pine'}`} />
              </motion.span>
              <h3 className={`mt-auto pt-12 text-[1.375rem] leading-tight font-bold transition-colors duration-500 ${on ? 'xl:text-white' : ''}`}>{title}</h3>
              <p className={`mt-3 max-w-[40ch] transition-colors duration-500 ${on ? 'xl:text-white/90' : ''}`}>{text}</p>
              <TextLink to={href ?? enquiryPath(id)} className={`mt-4 self-start transition-colors duration-500 ${on ? 'xl:text-white' : ''}`}>
                {href ? 'See AMC details' : 'Enquire'}<span className="sr-only">: {title}</span>
              </TextLink>
            </div>
            {on && <motion.span layoutId="service-accent" className="absolute inset-x-7 bottom-0 hidden h-[3px] bg-copper xl:block" transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />}
          </motion.li>
        )
      })}
    </RevealGroup>
  )
}
