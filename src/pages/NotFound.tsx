import { Link } from 'react-router-dom'
import { CarvedArt } from '../components/CarvedArt'
import { PageHero } from '../components/PageHero'
import { useI18n } from '../i18n'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <>
      <PageHero title={t('notFoundTitle')} sub={t('notFoundText')} />
      <section className="section section-light">
        <div className="container empty">
          <div style={{ width: 240, aspectRatio: '5/6', borderRadius: 20, overflow: 'hidden' }}>
            <CarvedArt motif="elephant" seed="404" label="Temple elephant" />
          </div>
          <Link to="/" className="btn btn-kumkum">{t('backHome')}</Link>
        </div>
      </section>
    </>
  )
}
