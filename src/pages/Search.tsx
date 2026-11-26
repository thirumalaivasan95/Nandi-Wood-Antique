import { Link, useSearchParams } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { useI18n, type TKey } from '../i18n'
import { categories, products, type Tag } from '../lib/catalog'
import { ProductGrid } from './Category'

const TAG_TITLE: Record<Tag, TKey> = { new: 'newArrivals', best: 'bestSellers', deal: 'limitedDeals', limited: 'tagLimited' }

export default function SearchPage() {
  const { t } = useI18n()
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').trim().toLowerCase()
  const tag = params.get('tag') as Tag | null

  const terms = q.split(/\s+/).filter(Boolean)
  const results = products.filter((p) => {
    if (tag) return p.tags.includes(tag)
    const cat = categories.find((c) => c.slug === p.category)
    const hay = [
      ...Object.values(p.name),
      ...Object.values(p.description),
      p.wood,
      p.size,
      ...(cat ? Object.values(cat.name) : []),
      ...(cat?.subs.find((s) => s.slug === p.sub) ? Object.values(cat.subs.find((s) => s.slug === p.sub)!.name) : []),
    ]
      .join(' ')
      .toLowerCase()
    return terms.every((term) => hay.includes(term))
  })

  const title = tag && TAG_TITLE[tag] ? t(TAG_TITLE[tag]) : t('searchResults')
  return (
    <>
      <PageHero title={title} sub={q ? `${t('searchFor')} “${params.get('q')}” · ${results.length} ${t('results')}` : `${results.length} ${t('results')}`} crumbs={[{ label: title }]} />
      <section className="section section-light" style={{ paddingTop: 50 }}>
        <div className="container">
          {results.length ? (
            <ProductGrid items={results} />
          ) : (
            <div className="empty">
              <p>{t('noResults')}</p>
              <Link className="btn btn-gold" to="/custom-order">{t('ctaCustom')}</Link>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
