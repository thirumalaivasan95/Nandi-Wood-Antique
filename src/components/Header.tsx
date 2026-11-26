import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useI18n } from '../i18n'
import { categories, inCategory, type Category } from '../lib/catalog'
import { useShop } from '../store/shop'
import { ProductMedia } from './CarvedArt'
import { CartIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from './Icons'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Ornaments'

function MegaPanel({ cat }: { cat: Category }) {
  const { t, pick } = useI18n()
  const featured = inCategory(cat.slug).slice(0, 2)
  return (
    <motion.div
      className="mega"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container mega-grid">
        <div>
          <span className="eyebrow">{t('allCategories')}</span>
          <h3 className="gold-text" style={{ marginTop: 10 }}>{pick(cat.name)}</h3>
          <ul className="mega-subs">
            {cat.subs.map((s) => (
              <li key={s.slug}><Link to={`/category/${cat.slug}?sub=${s.slug}`}>{pick(s.name)}</Link></li>
            ))}
          </ul>
          <Link to={`/category/${cat.slug}`} className="btn btn-outline btn-sm" style={{ marginTop: 18 }}>{t('seeAll')}</Link>
        </div>
        <div style={{ aspectRatio: '5/6', borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(201,162,74,.35)' }}>
          <ProductMedia images={[]} motif={cat.motif} seed={cat.slug} label={pick(cat.name)} />
        </div>
        <div className="mega-feature">
          {featured.map((p) => (
            <Link key={p.slug} to={`/product/${p.slug}`}>
              <div style={{ aspectRatio: '1/1.05' }}>
                <ProductMedia images={p.images} motif={p.motif} seed={p.slug} label={pick(p.name)} />
              </div>
              <div className="cap"><b>{pick(p.name)}</b>{p.size}</div>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export function Header() {
  const { t, pick } = useI18n()
  const { cartCount, wishlist, setDrawerOpen } = useShop()
  const [scrolled, setScrolled] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setHover(null)
    setMobileOpen(false)
  }, [location.pathname, location.search])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`)
  }
  const hoverCat = categories.find((c) => c.slug === hover)

  return (
    <>
      <div className="announce">{t('announce')}</div>
      <header className={`header ${scrolled ? 'scrolled' : ''}`} onMouseLeave={() => setHover(null)}>
        <div className="container header-top">
          <button className="icon-btn menu-toggle" onClick={() => setMobileOpen(true)} aria-label={t('menu')}><MenuIcon /></button>
          <Link to="/" aria-label="Nandi Wood Antique – home"><Logo /></Link>
          <form className="search" onSubmit={submit} role="search">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('searchPlaceholder')} aria-label={t('searchPlaceholder')} />
            <button type="submit" aria-label="Search"><SearchIcon size={18} /></button>
          </form>
          <div className="header-actions">
            <LanguageSwitcher />
            <Link to="/wishlist" className="icon-btn" aria-label={t('wishlist')}>
              <HeartIcon />
              {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
            </Link>
            <button className="icon-btn" onClick={() => setDrawerOpen(true)} aria-label={t('cart')}>
              <CartIcon />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span key={cartCount} className="badge" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 15 }}>
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
        <nav className="nav" aria-label="Main">
          <ul className="nav-list container">
            {categories.map((c) => (
              <li key={c.slug} className="nav-item" onMouseEnter={() => setHover(c.slug)}>
                <NavLink to={`/category/${c.slug}`}>{pick(c.name)}</NavLink>
              </li>
            ))}
            <li className="nav-item accent" onMouseEnter={() => setHover(null)}><NavLink to="/custom-order">{t('customOrders')}</NavLink></li>
            <li className="nav-item" onMouseEnter={() => setHover(null)}><NavLink to="/about">{t('about')}</NavLink></li>
          </ul>
          <AnimatePresence mode="wait">{hoverCat && <MegaPanel key={hoverCat.slug} cat={hoverCat} />}</AnimatePresence>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div className="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />
            <motion.aside
              className="mobile-nav"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <Logo />
                <button className="icon-btn" onClick={() => setMobileOpen(false)} aria-label="Close"><CloseIcon /></button>
              </div>
              <Link to="/">{t('home')}</Link>
              {categories.map((c) => (
                <details key={c.slug}>
                  <summary>{pick(c.name)}</summary>
                  <Link to={`/category/${c.slug}`}>{t('all')}</Link>
                  {c.subs.map((s) => <Link key={s.slug} to={`/category/${c.slug}?sub=${s.slug}`}>{pick(s.name)}</Link>)}
                </details>
              ))}
              <Link to="/custom-order">{t('customOrders')}</Link>
              <Link to="/about">{t('about')}</Link>
              <Link to="/contact">{t('contact')}</Link>
              <Link to="/wishlist">{t('wishlist')}</Link>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
