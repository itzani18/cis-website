import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Phone } from 'lucide-react'
import { company, navigation } from '../../data/company'
import { ease, fadeUp, stagger } from '../../lib/motion'
import { whatsappUrl } from '../../lib/links'
import { Logo } from '../brand/Logo'
import { Button } from '../ui/Button'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/** Routes whose hero is navy, so the transparent bar needs light text. */
const darkHeroes = ['/', '/amc-it-solutions']

export function Navbar() {
  const { pathname } = useLocation()
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)

  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 24))
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 1100px)')
    const close = () => setOpen(false)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        close()
        toggle.current?.focus()
      }
      if (e.key !== 'Tab') return
      const items = [...header.current.querySelectorAll('a, button')].filter((el) => el.offsetParent)
      const [first, last] = [items[0], items.at(-1)]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', close)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  const light = darkHeroes.includes(pathname) && !solid && !open

  return (
    <header
      ref={header}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${light ? 'on-dark' : ''} ${
        open ? 'bg-white' : solid ? 'bg-white/92 shadow-[0_1px_0_#e1e7e1,0_12px_32px_-20px_rgb(14_42_32/.35)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className={`shell flex items-center justify-between gap-6 transition-[height] duration-500 ease-out-soft ${solid ? 'h-[72px]' : 'h-20 lg:h-24'}`}>
        <Link to="/" aria-label="Choudhary Infocom Solution, home" className="rounded-md">
          <Logo light={light} />
        </Link>

        <nav aria-label="Main" className="hidden min-[1100px]:block">
          <ul className="flex items-center gap-1">
            {navigation.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'} className={`group relative flex min-h-11 items-center px-3.5 text-[0.9375rem] font-medium transition-colors duration-300 ${light ? 'text-white/80 hover:text-white aria-[current=page]:text-white' : 'text-graphite/85 hover:text-board aria-[current=page]:text-board'}`}>
                  {({ isActive }) => (
                    <>
                      {label}
                      {isActive ? (
                        <motion.span layoutId="nav-active" transition={{ duration: 0.5, ease }} className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-copper" />
                      ) : (
                        <span className={`absolute inset-x-3.5 bottom-1 h-0.5 origin-left scale-x-0 rounded-full transition-transform duration-400 ease-out-soft group-hover:scale-x-100 ${light ? 'bg-white/50' : 'bg-pine/50'}`} />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button href={company.phoneHref} size="sm" variant={light ? 'light' : 'primary'} icon={Phone} className="hidden! whitespace-nowrap sm:inline-flex!" aria-label={`Call CIS on ${company.phoneDisplay}`}>
            {company.phoneDisplay}
          </Button>
          <button
            ref={toggle} type="button" onClick={() => setOpen((o) => !o)}
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}
            className={`relative grid size-12 place-items-center rounded-xl transition-[background-color,scale] active:scale-95 min-[1100px]:hidden ${light ? 'text-white hover:bg-white/10' : 'text-board hover:bg-mist/70'}`}
          >
            {[
              { closed: { y: -7 }, opened: { y: 0, rotate: 45 } },
              { closed: { scaleX: 1 }, opened: { scaleX: 0 } },
              { closed: { y: 7 }, opened: { y: 0, rotate: -45 } },
            ].map((v, i) => (
              <motion.span
                key={i} initial={false} transition={{ duration: 0.35, ease }}
                animate={open ? v.opened : { rotate: 0, ...v.closed }}
                className="absolute h-0.5 w-6 rounded-full bg-current"
              />
            ))}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0 }} animate={{ height: 'calc(100dvh - 72px)' }} exit={{ height: 0 }}
            transition={{ duration: 0.45, ease }}
            className="overflow-y-auto bg-white min-[1100px]:hidden"
          >
            <motion.nav aria-label="Mobile" variants={stagger(0.05, 0.1)} initial="hidden" animate="show" className="shell flex min-h-full flex-col justify-between gap-10 pt-4 pb-10">
              <ul>
                {navigation.map(({ to, label }) => (
                  <motion.li key={to} variants={fadeUp} className="border-b border-mist">
                    <NavLink
                      to={to} end={to === '/'} onClick={() => setOpen(false)}
                      className="group flex items-center justify-between py-4 font-display text-2xl font-semibold tracking-tight text-board aria-[current=page]:text-pine"
                    >
                      {label}
                      <span className="size-2.5 scale-0 rounded-full bg-copper transition-transform group-aria-[current=page]:scale-100" />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <motion.div variants={fadeUp} className="grid gap-3 sm:grid-cols-2">
                <Button href={company.phoneHref} icon={Phone}>{company.phoneDisplay}</Button>
                <Button href={whatsappUrl()} variant="outline" icon={WhatsAppIcon}>WhatsApp</Button>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
