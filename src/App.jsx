import { lazy, Suspense, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig, useScroll } from 'framer-motion'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { FloatingActions } from './components/layout/FloatingActions'
import { ease } from './lib/motion'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const ProductsServices = lazy(() => import('./pages/ProductsServices'))
const AmcSolutions = lazy(() => import('./pages/AmcSolutions'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  const location = useLocation()
  const main = useRef(null)
  const { scrollYProgress } = useScroll()

  const afterExit = () => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    main.current?.focus({ preventScroll: true })
  }

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="btn btn-primary fixed! top-3 left-3 z-[100] -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Navbar />
      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-copper" />
      <main id="main" ref={main} tabIndex={-1} className="min-h-screen outline-none">
        <AnimatePresence mode="wait" onExitComplete={afterExit}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.45, ease } }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.22, ease: 'easeIn' } }}
          >
            <Suspense fallback={<div className="min-h-screen" />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/products-services" element={<ProductsServices />} />
                <Route path="/amc-it-solutions" element={<AmcSolutions />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingActions />
    </MotionConfig>
  )
}
