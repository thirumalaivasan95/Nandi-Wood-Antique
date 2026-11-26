import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { LANGUAGES, useI18n } from '../i18n'
import { categories, site } from '../lib/catalog'
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, PinterestIcon, YoutubeIcon } from './Icons'
import { BorderStrip, Logo } from './Ornaments'

export function Footer() {
  const { t, pick, lang, setLang } = useI18n()
  const [done, setDone] = useState(false)
  const subscribe = (e: FormEvent) => {
    e.preventDefault()
    setDone(true)
  }
  return (
    <footer className="footer">
      <BorderStrip />
      <div className="container footer-grid">
        <div className="footer-about">
          <Logo />
          <p>{t('footerAbout')}</p>
          <div className="socials">
            <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon /></a>
            <a href={site.social.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><YoutubeIcon /></a>
            <a href={site.social.pinterest} target="_blank" rel="noreferrer" aria-label="Pinterest"><PinterestIcon /></a>
          </div>
        </div>
        <div>
          <h4>{t('quickLinks')}</h4>
          <ul>
            {categories.map((c) => <li key={c.slug}><Link to={`/category/${c.slug}`}>{pick(c.name)}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4>{t('help')}</h4>
          <ul>
            <li><Link to="/custom-order">{t('customOrders')}</Link></li>
            <li><Link to="/about">{t('about')}</Link></li>
            <li><Link to="/contact">{t('contact')}</Link></li>
            <li><Link to="/contact">{t('shippingInfo')}</Link></li>
            <li><Link to="/contact">{t('careGuide')}</Link></li>
            <li><Link to="/contact">{t('returns')}</Link></li>
          </ul>
        </div>
        <div className="newsletter">
          <h4>{t('newsletter')}</h4>
          <p style={{ fontSize: 18 }}>{t('newsletterText')}</p>
          {done ? (
            <p className="gold-text" style={{ marginTop: 14, fontFamily: 'var(--font-display)' }}>{t('subscribed')}</p>
          ) : (
            <form onSubmit={subscribe}>
              <input type="email" required placeholder={t('emailPlaceholder')} aria-label={t('emailPlaceholder')} />
              <button className="btn btn-gold btn-sm" type="submit">{t('subscribe')}</button>
            </form>
          )}
          <div style={{ display: 'grid', gap: 8, marginTop: 22, fontSize: 17 }}>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} style={{ display: 'flex', gap: 10 }}><PhoneIcon size={18} />{site.phone}</a>
            <a href={`mailto:${site.email}`} style={{ display: 'flex', gap: 10 }}><MailIcon size={18} />{site.email}</a>
            <span style={{ display: 'flex', gap: 10 }}><PinIcon size={18} style={{ flex: 'none', marginTop: 4 }} />{site.address}</span>
          </div>
          <div className="footer-langs">
            {LANGUAGES.map((l) => (
              <button key={l.code} className={l.code === lang ? 'active' : ''} onClick={() => setLang(l.code)}>{l.label}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {site.brand} · {site.brandTamil}. {t('rights')}</span>
        <span>{t('tagline')} · Madurai, Tamil Nadu</span>
      </div>
    </footer>
  )
}
