import { Link } from 'react-router-dom'
import { CarvedArt } from '../components/CarvedArt'
import { CountUp, Reveal, Tilt } from '../components/Motion'
import { LotusDivider, NandiEmblem } from '../components/Ornaments'
import { PageHero } from '../components/PageHero'
import { useI18n, type TKey } from '../i18n'
import { site } from '../lib/catalog'

export default function AboutPage() {
  const { t } = useI18n()
  return (
    <>
      <PageHero title={t('aboutTitle')} sub={t('tagline')} crumbs={[{ label: t('about') }]} />
      <section className="section section-light">
        <div className="container">
          <div className="prose">
            <Reveal><p>{t('aboutP1')}</p></Reveal>
            <Reveal style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
              {(['door', 'pillar', 'mandapam'] as const).map((m) => (
                <Tilt key={m} style={{ aspectRatio: '5/6', borderRadius: 18, overflow: 'hidden', boxShadow: 'var(--shadow-lift)' }}>
                  <CarvedArt motif={m} seed={`about-${m}`} label={m} />
                </Tilt>
              ))}
            </Reveal>
            <Reveal><p>{t('aboutP2')}</p></Reveal>
            <Reveal style={{ display: 'grid', justifyItems: 'center', gap: 16 }}>
              <NandiEmblem style={{ width: 160 }} />
              <LotusDivider color="var(--teak-600)" />
            </Reveal>
            <Reveal><p style={{ fontStyle: 'italic', textAlign: 'center' }}>{t('aboutP3')}</p></Reveal>
            <Reveal className="stats" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))' }}>
              {site.stats.map((s) => (
                <div key={s.key} className="stat">
                  <b><CountUp to={s.value} suffix={s.suffix} /></b>
                  <span>{t(s.key as TKey)}</span>
                </div>
              ))}
            </Reveal>
            <Reveal style={{ textAlign: 'center' }}>
              <Link to="/custom-order" className="btn btn-kumkum">{t('ctaCustom')}</Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
