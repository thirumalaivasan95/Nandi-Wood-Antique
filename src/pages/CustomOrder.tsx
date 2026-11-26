import { useState, type FormEvent } from 'react'
import { WhatsAppIcon } from '../components/Icons'
import { Reveal } from '../components/Motion'
import { PageHero } from '../components/PageHero'
import { useI18n, type TKey } from '../i18n'
import { categories, waLink } from '../lib/catalog'

const FIELDS = ['formName', 'formPhone', 'formCity', 'formCategory', 'formSize', 'formWood', 'formBudget', 'formDetails'] as const satisfies readonly TKey[]
const WOODS = ['Burma Teak', 'Teak', 'Rosewood', 'Vengai (Kino)', 'Jackwood (Pala)', 'Neem']

export default function CustomOrderPage() {
  const { t, pick } = useI18n()
  const [form, setForm] = useState<Record<(typeof FIELDS)[number], string>>(() => Object.fromEntries(FIELDS.map((f) => [f, ''])) as never)
  const set = (k: (typeof FIELDS)[number]) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const body = FIELDS.filter((f) => form[f]).map((f) => `• ${t(f)}: ${form[f]}`).join('\n')
    window.open(waLink(`${t('waCustom')}\n\n${body}`), '_blank', 'noopener')
  }

  return (
    <>
      <PageHero title={t('customPageTitle')} sub={t('customPageSub')} crumbs={[{ label: t('customOrders') }]} />
      <section className="section section-light" style={{ paddingTop: 60 }}>
        <div className="container">
          <Reveal>
            <form className="form-card carved-frame" onSubmit={submit}>
              <div className="form-grid">
                <div className="field"><label htmlFor="f-name">{t('formName')}</label><input id="f-name" required value={form.formName} onChange={set('formName')} autoComplete="name" /></div>
                <div className="field"><label htmlFor="f-phone">{t('formPhone')}</label><input id="f-phone" required type="tel" value={form.formPhone} onChange={set('formPhone')} autoComplete="tel" /></div>
                <div className="field"><label htmlFor="f-city">{t('formCity')}</label><input id="f-city" value={form.formCity} onChange={set('formCity')} /></div>
                <div className="field">
                  <label htmlFor="f-cat">{t('formCategory')}</label>
                  <select id="f-cat" required value={form.formCategory} onChange={set('formCategory')}>
                    <option value="" disabled>—</option>
                    {categories.flatMap((c) => c.subs.map((s) => <option key={s.slug} value={`${pick(c.name)} – ${pick(s.name)}`}>{pick(c.name)} – {pick(s.name)}</option>))}
                  </select>
                </div>
                <div className="field"><label htmlFor="f-size">{t('formSize')}</label><input id="f-size" placeholder="e.g. 7 ft × 4 ft" value={form.formSize} onChange={set('formSize')} /></div>
                <div className="field">
                  <label htmlFor="f-wood">{t('formWood')}</label>
                  <select id="f-wood" value={form.formWood} onChange={set('formWood')}>
                    <option value="">—</option>
                    {WOODS.map((w) => <option key={w}>{w}</option>)}
                  </select>
                </div>
                <div className="field full"><label htmlFor="f-budget">{t('formBudget')}</label><input id="f-budget" inputMode="numeric" value={form.formBudget} onChange={set('formBudget')} /></div>
                <div className="field full"><label htmlFor="f-details">{t('formDetails')}</label><textarea id="f-details" required value={form.formDetails} onChange={set('formDetails')} /></div>
              </div>
              <button className="btn btn-wa btn-block" type="submit" style={{ marginTop: 24 }}><WhatsAppIcon /> {t('formSubmit')}</button>
              <p className="form-note">{t('formNote')}</p>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}
