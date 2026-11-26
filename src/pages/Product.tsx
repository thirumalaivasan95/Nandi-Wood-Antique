import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProductMedia } from '../components/CarvedArt'
import { QtyControl } from '../components/CartDrawer'
import { BoxIcon, CartIcon, HandsIcon, HeartIcon, ShieldIcon, TruckIcon, WhatsAppIcon } from '../components/Icons'
import { Reveal } from '../components/Motion'
import { BorderStrip, LotusDivider } from '../components/Ornaments'
import { ProductRow, Stars } from '../components/ProductCard'
import { useI18n } from '../i18n'
import { discount, formatPrice, getCategory, getProduct, inCategory, products, waLink } from '../lib/catalog'
import { useShop } from '../store/shop'
import NotFound from './NotFound'

export default function ProductPage() {
  const { slug } = useParams()
  const { t, pick } = useI18n()
  const { addToCart, toggleWishlist, inWishlist } = useShop()
  const [qty, setQty] = useState(1)
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)
  const product = getProduct(slug)
  if (!product) return <NotFound />

  const cat = getCategory(product.category)
  const sub = cat?.subs.find((s) => s.slug === product.sub)
  const name = pick(product.name)
  const pct = discount(product)
  const wished = inWishlist(product.slug)
  const views = Math.max(product.images.length, 4)
  const related = [...inCategory(product.category), ...products.filter((p) => p.category !== product.category && p.tags.includes('best'))]
    .filter((p) => p.slug !== product.slug)
    .slice(0, 8)
  const waText = `${t('waGreeting')}\n\n${name}\n${t('size')}: ${product.size}\n${t('wood')}: ${product.wood}\n${t('quantity')}: ${qty}\n${formatPrice(product.price)}\n${location.href}`

  return (
    <>
      <section className="section section-light" style={{ paddingTop: 40 }}>
        <div className="container">
          <nav className="crumbs" style={{ justifyContent: 'flex-start', marginBottom: 26, color: 'var(--teak-700)' }} aria-label="Breadcrumb">
            <Link to="/">{t('home')}</Link><span>›</span>
            {cat && <><Link to={`/category/${cat.slug}`}>{pick(cat.name)}</Link><span>›</span></>}
            {sub && cat && <><Link to={`/category/${cat.slug}?sub=${sub.slug}`}>{pick(sub.name)}</Link><span>›</span></>}
            <span>{name}</span>
          </nav>
          <div className="pdp">
            <Reveal className="pdp-gallery">
              <div
                className="pdp-main"
                onPointerMove={(e) => {
                  if (e.pointerType !== 'mouse') return
                  const r = e.currentTarget.getBoundingClientRect()
                  setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
                }}
                onPointerLeave={() => setZoom(null)}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    className="media-slot"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <div className="zoom-layer" style={{ transform: zoom ? 'scale(1.9)' : 'none', transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : 'center' }}>
                      <ProductMedia images={product.images} motif={product.motif} seed={product.slug} label={name} index={active} />
                    </div>
                  </motion.div>
                </AnimatePresence>
                <div className="card-tags">
                  {pct > 0 && <span className="tag tag-deal">-{pct}%</span>}
                </div>
              </div>
              <div className="pdp-thumbs">
                {Array.from({ length: views }, (_, i) => (
                  <button key={i} className={i === active ? 'active' : ''} onClick={() => setActive(i)} aria-label={`${name} ${i + 1}`}>
                    <ProductMedia images={product.images} motif={product.motif} seed={product.slug} label="" index={i} />
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal className="pdp-info" delay={0.1}>
              <span className="eyebrow">{cat ? pick(cat.name) : ''}</span>
              <h1>{name}</h1>
              <Stars rating={product.rating} count={product.reviews} />
              <span style={{ marginLeft: 8, fontSize: 16, opacity: 0.7 }}>{t('reviews')}</span>
              <div className="price-line" style={{ marginTop: 18 }}>
                <span className="price">{formatPrice(product.price)}</span>
                {pct > 0 && <><span className="mrp">{formatPrice(product.mrp!)}</span><span className="pct">{pct}% {t('off')}</span></>}
              </div>
              <small style={{ opacity: 0.65 }}>{t('inclTax')}</small>

              <div className="pdp-specs">
                <div><small>{t('size')}</small><b>{product.size}</b></div>
                <div><small>{t('wood')}</small><b>{product.wood}</b></div>
                <div><small>{t('leadTime')}</small><b>{product.leadTime}</b></div>
              </div>

              <div className="pdp-actions">
                <QtyControl value={qty} onChange={(v) => setQty(Math.max(1, v))} />
                <button className="btn btn-kumkum" onClick={() => addToCart(product.slug, qty)}><CartIcon size={18} /> {t('addToCart')}</button>
                <motion.button whileTap={{ scale: 0.8 }} className="heart-lg" onClick={() => toggleWishlist(product.slug)} aria-label={wished ? t('removeWishlist') : t('addWishlist')} aria-pressed={wished}>
                  <HeartIcon filled={wished} />
                </motion.button>
              </div>
              <a className="btn btn-wa" href={waLink(waText)} target="_blank" rel="noreferrer"><WhatsAppIcon /> {t('enquireWhatsApp')}</a>

              <div className="pdp-desc" style={{ marginTop: 34 }}>
                <h3>{t('description')}</h3>
                <LotusDivider color="var(--teak-600)" width={160} />
                <p style={{ marginTop: 10 }}>{pick(product.description)}</p>
              </div>
              <div className="pdp-promise">
                <div><TruckIcon />{t('promiseShipping')}</div>
                <div><ShieldIcon />{t('promiseWarranty')}</div>
                <div><BoxIcon />{t('promisePacking')}</div>
                <div><HandsIcon />{t('promiseDirect')}</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <BorderStrip />
      <section className="section">
        <div className="container">
          <Reveal className="section-head row">
            <div>
              <span className="eyebrow">{cat ? pick(cat.name) : ''}</span>
              <h2 className="gold-text">{t('youMayLike')}</h2>
            </div>
          </Reveal>
          <ProductRow items={related} />
        </div>
      </section>
    </>
  )
}
