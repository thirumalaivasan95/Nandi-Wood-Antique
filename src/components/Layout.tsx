import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useI18n } from '../i18n'
import { site, waLink } from '../lib/catalog'
import { CartDrawer } from './CartDrawer'
import { Footer } from './Footer'
import { Header } from './Header'
import { ChevronIcon, WhatsAppIcon } from './Icons'
import { Loader } from './Loader'

export function Layout() {
  const location = useLocation()
  const { t } = useI18n()
  const { scrollYProgress, scrollY } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const [showTop, setShowTop] = useState(false)

  useMotionValueEvent(scrollY, 'change', (v) => setShowTop(v > 900))
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  return (
    <>
      <Loader />
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
            <Outlet />
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <CartDrawer />
      <a className="wa-float" href={waLink(`${t('waGreeting')} ${site.brand}`)} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <WhatsAppIcon size={30} />
      </a>
      <AnimatePresence>
        {showTop && (
          <motion.button className="to-top" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
            <ChevronIcon dir="up" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
