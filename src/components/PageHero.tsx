import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import { SplitWords } from './Motion'
import { BorderStrip, Kolam, LotusDivider } from './Ornaments'

export function PageHero({ title, sub, crumbs = [] }: { title: string; sub?: ReactNode; crumbs?: { label: string; to?: string }[] }) {
  const { t } = useI18n()
  return (
    <>
      <section className="page-hero">
        <Kolam className="kolam-bg" />
        <div className="container" style={{ position: 'relative' }}>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">{t('home')}</Link>
            {crumbs.map((c) => (
              <span key={c.label} style={{ display: 'contents' }}>
                <span>›</span>
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}
              </span>
            ))}
          </nav>
          <h1><SplitWords text={title} /></h1>
          <LotusDivider />
          {sub && <p style={{ marginTop: 10 }}>{sub}</p>}
        </div>
      </section>
      <BorderStrip />
    </>
  )
}
