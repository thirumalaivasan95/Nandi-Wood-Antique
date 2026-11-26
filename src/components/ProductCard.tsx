import { motion } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useI18n, type TKey } from '../i18n'
import { discount, formatPrice, type Product, type Tag } from '../lib/catalog'
import { useShop } from '../store/shop'
import { ProductMedia } from './CarvedArt'
import { ChevronIcon, HeartIcon } from './Icons'
import { Tilt, staggerItem } from './Motion'

const TAG_KEY: Record<Tag, TKey> = { new: 'tagNew', best: 'tagBest', limited: 'tagLimited', deal: 'tagDeal' }

export function Stars({ rating, count }: { rating: number; count?: number }) {
  const full = Math.round(rating)
  return (
    <span className="stars" aria-label={`${rating} / 5`}>
      {'★'.repeat(full)}
      {'☆'.repeat(5 - full)}
      {count !== undefined && <small>({count})</small>}
    </span>
  )
}

export function ProductCard({ product, showTags = true }: { product: Product; showTags?: boolean }) {
  const { t, pick } = useI18n()
  const { addToCart, toggleWishlist, inWishlist } = useShop()
  const name = pick(product.name)
  const pct = discount(product)
  const wished = inWishlist(product.slug)
  const href = `/product/${product.slug}`

  return (
    <motion.div variants={staggerItem}>
      <Tilt className="card" max={6}>
        <div className="card-media">
          <Link to={href} aria-label={name}>
            <ProductMedia images={product.images} motif={product.motif} seed={product.slug} label={name} />
          </Link>
          <span className="sheen" />
          {showTags && (
            <div className="card-tags">
              {pct > 0 && <span className="tag tag-deal">-{pct}%</span>}
              {product.tags.filter((x) => x !== 'deal').slice(0, 2).map((tag) => (
                <span key={tag} className={`tag tag-${tag}`}>{t(TAG_KEY[tag])}</span>
              ))}
            </div>
          )}
          <motion.button
            className="heart"
            whileTap={{ scale: 0.75 }}
            onClick={() => toggleWishlist(product.slug)}
            aria-label={wished ? t('removeWishlist') : t('addWishlist')}
            aria-pressed={wished}
          >
            <HeartIcon size={20} filled={wished} />
          </motion.button>
          <div className="card-quick">
            <button className="btn btn-gold btn-sm btn-block" onClick={() => addToCart(product.slug)}>
              {t('addToCart')} <ChevronIcon size={14} />
            </button>
          </div>
        </div>
        <div className="card-body">
          <h3><Link to={href}>{name}</Link></h3>
          <div className="card-meta"><span>{product.size}</span><span>{product.wood}</span></div>
          <Stars rating={product.rating} count={product.reviews} />
          <div className="price-line">
            <span className="price">{formatPrice(product.price)}</span>
            {pct > 0 && <><span className="mrp">{formatPrice(product.mrp!)}</span><span className="pct">{pct}% {t('off')}</span></>}
          </div>
        </div>
      </Tilt>
    </motion.div>
  )
}

export function ProductRow({ items }: { items: Product[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <div className="row-wrap">
      <button className="row-arrow prev" onClick={() => scroll(-1)} aria-label="Previous"><ChevronIcon dir="left" /></button>
      <motion.div
        ref={ref}
        className="row-scroller"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        {items.map((p) => <ProductCard key={p.slug} product={p} />)}
      </motion.div>
      <button className="row-arrow next" onClick={() => scroll(1)} aria-label="Next"><ChevronIcon /></button>
    </div>
  )
}
