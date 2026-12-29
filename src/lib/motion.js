export const ease = [0.22, 1, 0.36, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

export const stagger = (step = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
})

/** A card rising into place. `custom` is its delay in seconds. */
export const cardIn = {
  hidden: { opacity: 0, y: 48, scale: 0.96 },
  show: (delay = 0) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0.85, delay, ease } }),
}

/** Tells a `.luxe` surface where the cursor is. */
export const spotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
