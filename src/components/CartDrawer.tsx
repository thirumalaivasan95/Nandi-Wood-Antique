import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import { formatPrice, site, waLink } from '../lib/catalog'
import { useShop } from '../store/shop'
import { ProductMedia } from './CarvedArt'
import { CloseIcon, MailIcon, WhatsAppIcon } from './Icons'
import { LotusDivider } from './Ornaments'

export function useOrderMessage() {
  const { t, pick } = useI18n()
  const { cart, subtotal } = useShop()
  const lines = cart.map((l, i) => `${i + 1}. ${pick(l.product.name)} (${l.product.size}, ${l.product.wood}) × ${l.qty} = ${formatPrice(l.product.price * l.qty)}\n   ${location.origin}/product/${l.product.slug}`)
  return `${t('waGreeting')}\n\n${lines.join('\n')}\n\n${t('subtotal')}: ${formatPrice(subtotal)}`
}

export function QtyControl({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="qty">
      <button onClick={() => onChange(value - 1)} aria-label="Decrease">−</button>
      <span>{value}</span>
      <button onClick={() => onChange(value + 1)} aria-label="Increase">+</button>
    </div>
  )
}

export function CartLines() {
  const { pick, t } = useI18n()
  const { cart, setQty, removeFromCart, setDrawerOpen } = useShop()
  return (
    <AnimatePresence initial={false}>
      {cart.map((l) => (
        <motion.div key={l.slug} className="line" layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30, height: 0, padding: 0 }}>
          <Link to={`/product/${l.slug}`} className="line-media" onClick={() => setDrawerOpen(false)}>
            <ProductMedia images={l.product.images} motif={l.product.motif} seed={l.product.slug} label={pick(l.product.name)} />
          </Link>
          <div style={{ display: 'grid', gap: 6 }}>
            <h4>{pick(l.product.name)}</h4>
            <span className="meta">{l.product.size} · {l.product.wood}</span>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <QtyControl value={l.qty} onChange={(v) => setQty(l.slug, v)} />
              <button className="link-btn" onClick={() => removeFromCart(l.slug)}>{t('remove')}</button>
            </div>
          </div>
          <span className="price">{formatPrice(l.product.price * l.qty)}</span>
        </motion.div>
      ))}
    </AnimatePresence>
  )
}

export function CartDrawer() {
  const { t } = useI18n()
  const { cart, subtotal, drawerOpen, setDrawerOpen } = useShop()
  const message = useOrderMessage()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawerOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setDrawerOpen])

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div className="scrim" style={{ zIndex: 85 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawerOpen(false)} />
          <motion.aside
            className="drawer"
            role="dialog"
            aria-label={t('yourCart')}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="drawer-head">
              <h3 className="gold-text">{t('yourCart')}</h3>
              <button className="icon-btn" onClick={() => setDrawerOpen(false)} aria-label="Close"><CloseIcon /></button>
            </div>
            <div className="drawer-body">
              {cart.length === 0 ? (
                <div className="empty">
                  <LotusDivider />
                  <p>{t('emptyCart')}</p>
                  <button className="btn btn-outline" onClick={() => setDrawerOpen(false)}>{t('continueShopping')}</button>
                </div>
              ) : (
                <CartLines />
              )}
            </div>
            {cart.length > 0 && (
              <div className="drawer-foot">
                <div className="subtotal"><span>{t('subtotal')}</span><b>{formatPrice(subtotal)}</b></div>
                <p className="note">{t('cartNote')}</p>
                <a className="btn btn-wa btn-block" href={waLink(message)} target="_blank" rel="noreferrer"><WhatsAppIcon /> {t('sendEnquiry')}</a>
                <a className="btn btn-outline btn-block" href={`mailto:${site.email}?subject=${encodeURIComponent('Order enquiry – Nandi Wood Antique')}&body=${encodeURIComponent(message)}`}>
                  <MailIcon size={18} /> {t('sendEmail')}
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
