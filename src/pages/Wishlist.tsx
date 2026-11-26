import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { useI18n } from '../i18n'
import { useShop } from '../store/shop'
import { ProductGrid } from './Category'

export default function WishlistPage() {
  const { t } = useI18n()
  const { wishlist, addToCart, toggleWishlist } = useShop()
  return (
    <>
      <PageHero title={t('yourWishlist')} crumbs={[{ label: t('wishlist') }]} />
      <section className="section section-light" style={{ paddingTop: 50 }}>
        <div className="container">
          {wishlist.length ? (
            <>
              <div className="listing-bar">
                <span style={{ fontFamily: 'var(--font-display)' }}>{wishlist.length} {t('pieces')}</span>
                <button
                  className="btn btn-kumkum btn-sm"
                  onClick={() => wishlist.forEach((p) => {
                    addToCart(p.slug)
                    toggleWishlist(p.slug)
                  })}
                >
                  {t('moveToCart')}
                </button>
              </div>
              <ProductGrid items={wishlist} />
            </>
          ) : (
            <div className="empty">
              <p>{t('emptyWishlist')}</p>
              <Link className="btn btn-gold" to="/">{t('continueShopping')}</Link>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
