import type { ReactNode } from 'react'
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '../components/Icons'
import { Stagger, staggerItem } from '../components/Motion'
import { PageHero } from '../components/PageHero'
import { useI18n } from '../i18n'
import { site, waLink } from '../lib/catalog'
import { motion } from 'framer-motion'

export default function ContactPage() {
  const { t } = useI18n()
  const cards: [ReactNode, string, string, string?][] = [
    [<PhoneIcon size={26} />, t('call'), site.phone, `tel:${site.phone.replace(/\s/g, '')}`],
    [<WhatsAppIcon size={26} />, t('whatsapp'), `+${site.whatsapp}`, waLink(t('waGreeting'))],
    [<MailIcon size={26} />, t('email'), site.email, `mailto:${site.email}`],
    [<ClockIcon size={26} />, t('hours'), site.hours],
  ]
  return (
    <>
      <PageHero title={t('contactTitle')} sub={t('visitText')} crumbs={[{ label: t('contact') }]} />
      <section className="section section-light">
        <div className="container" style={{ display: 'grid', gap: 40 }}>
          <Stagger className="contact-grid">
            {cards.map(([icon, title, value, href]) => {
              const inner = (
                <>
                  <span className="ic">{icon}</span>
                  <h3>{title}</h3>
                  <p>{value}</p>
                </>
              )
              return (
                <motion.div key={title} variants={staggerItem}>
                  {href ? <a className="contact-card" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{inner}</a> : <div className="contact-card">{inner}</div>}
                </motion.div>
              )
            })}
          </Stagger>
          <div className="visit" style={{ background: 'var(--wood-grad)' }}>
            <div className="visit-text">
              <span className="eyebrow">{t('address')}</span>
              <h2 className="gold-text">{site.brand}</h2>
              <p style={{ display: 'flex', gap: 12 }}><PinIcon size={22} style={{ flex: 'none', marginTop: 4 }} />{site.address}</p>
              <a href={site.mapUrl} target="_blank" rel="noreferrer" className="btn btn-gold">{t('getDirections')}</a>
            </div>
            <iframe
              title="Map"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}
              style={{ border: 0, width: '100%', minHeight: 380, filter: 'sepia(.5) saturate(.8) contrast(1.05)' }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  )
}
