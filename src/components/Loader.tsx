import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { NandiEmblem } from './Ornaments'

export function Loader() {
  const [show, setShow] = useState(() => {
    if (new URLSearchParams(location.search).has('noloader')) sessionStorage.setItem('ns-loaded', '1')
    return !sessionStorage.getItem('ns-loaded')
  })
  useEffect(() => {
    if (!show) return
    const t = setTimeout(() => {
      setShow(false)
      sessionStorage.setItem('ns-loaded', '1')
    }, 1900)
    return () => clearTimeout(t)
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="loader" onClick={() => setShow(false)} exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <div className="loader-inner">
            <motion.div initial={{ scale: 0.6, rotate: -20, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
              <NandiEmblem className="loader-logo" />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }} style={{ textAlign: 'center' }}>
              <div className="brand-name gold-text">Nandi Wood Antique</div>
              <div className="brand-sub" style={{ fontSize: 16, marginTop: 8 }}>நந்தி வுட் ஆண்டிக்</div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
