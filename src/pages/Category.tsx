import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { CloseIcon } from '../components/Icons'
import { PageHero } from '../components/PageHero'
import { ProductCard } from '../components/ProductCard'
import { useI18n } from '../i18n'
import { formatPrice, getCategory, inCategory, type Product } from '../lib/catalog'
import NotFound from './NotFound'

type Sort = 'featured' | 'low' | 'high' | 'rating'

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <motion.div
      key={items.map((p) => p.slug).join()}
      className="grid-products"
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
    >
      {items.map((p) => <ProductCard key={p.slug} product={p} />)}
    </motion.div>
  )
}

export function sortProducts(items: Product[], sort: Sort) {
  const list = [...items]
  if (sort === 'low') list.sort((a, b) => a.price - b.price)
  if (sort === 'high') list.sort((a, b) => b.price - a.price)
  if (sort === 'rating') list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
  return list
}

export default function CategoryPage() {
  const { slug } = useParams()
  const { t, pick } = useI18n()
  const [params, setParams] = useSearchParams()
  const [sort, setSort] = useState<Sort>('featured')
  const [wood, setWood] = useState<string | null>(null)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const cat = getCategory(slug)
  const all = useMemo(() => (slug ? inCategory(slug) : []), [slug])
  const ceiling = Math.max(0, ...all.map((p) => p.price))
  const [maxPrice, setMaxPrice] = useState<number | null>(null)
  const sub = params.get('sub')

  if (!cat) return <NotFound />

  const woods = [...new Set(all.map((p) => p.wood))]
  const limit = maxPrice ?? ceiling
  const items = sortProducts(
    all.filter((p) => (!sub || p.sub === sub) && (!wood || p.wood === wood) && p.price <= limit),
    sort,
  )
  const setSub = (s: string | null) => setParams(s ? { sub: s } : {}, { replace: true })
  const clear = () => {
    setSub(null)
    setWood(null)
    setMaxPrice(null)
  }
  const subName = cat.subs.find((s) => s.slug === sub)

  return (
    <>
      <PageHero
        title={subName ? pick(subName.name) : pick(cat.name)}
        sub={`${all.length} ${t('pieces')} · ${t('tagline')}`}
        crumbs={[{ label: pick(cat.name), to: subName ? `/category/${cat.slug}` : undefined }, ...(subName ? [{ label: pick(subName.name) }] : [])]}
      />
      <section className="section section-light" style={{ paddingTop: 50 }}>
        <div className="container listing">
          <aside className={`filters ${filtersOpen ? 'open' : ''}`} aria-label={t('filters')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4 style={{ margin: 0 }}>{t('category')}</h4>
              <button className="filter-toggle icon-btn" style={{ color: 'var(--teak-800)' }} onClick={() => setFiltersOpen(false)} aria-label="Close"><CloseIcon /></button>
            </div>
            <div className="chip-list" style={{ marginTop: 10 }}>
              <button className={`chip ${!sub ? 'active' : ''}`} onClick={() => setSub(null)}>{t('all')}</button>
              {cat.subs.map((s) => (
                <button key={s.slug} className={`chip ${sub === s.slug ? 'active' : ''}`} onClick={() => setSub(s.slug)}>{pick(s.name)}</button>
              ))}
            </div>
            <h4>{t('woodType')}</h4>
            <div className="chip-list">
              <button className={`chip ${!wood ? 'active' : ''}`} onClick={() => setWood(null)}>{t('all')}</button>
              {woods.map((w) => <button key={w} className={`chip ${wood === w ? 'active' : ''}`} onClick={() => setWood(w)}>{w}</button>)}
            </div>
            <h4>{t('maxPrice')}</h4>
            <input type="range" min={0} max={ceiling} step={500} value={limit} onChange={(e) => setMaxPrice(Number(e.target.value))} aria-label={t('maxPrice')} />
            <div className="range-val">{formatPrice(limit)}</div>
            <button className="link-btn" style={{ marginTop: 18 }} onClick={clear}>{t('clear')}</button>
          </aside>
          <div>
            <div className="listing-bar">
              <span style={{ fontFamily: 'var(--font-display)' }}>{items.length} {t('results')}</span>
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn btn-outline btn-sm filter-toggle" style={{ color: 'var(--teak-800)', borderColor: 'var(--teak-600)', background: 'transparent' }} onClick={() => setFiltersOpen(true)}>{t('filters')}</button>
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label={t('sortBy')}>
                  <option value="featured">{t('sortBy')}: {t('sortFeatured')}</option>
                  <option value="low">{t('sortPriceLow')}</option>
                  <option value="high">{t('sortPriceHigh')}</option>
                  <option value="rating">{t('sortRating')}</option>
                </select>
              </div>
            </div>
            {items.length ? (
              <ProductGrid items={items} />
            ) : (
              <div className="empty">
                <p>{t('noResults')}</p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <button className="btn btn-kumkum" onClick={clear}>{t('clear')}</button>
                  <Link className="btn btn-gold" to="/custom-order">{t('ctaCustom')}</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
