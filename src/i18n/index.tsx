import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import en from './locales/en.json'
import ta from './locales/ta.json'
import hi from './locales/hi.json'
import ml from './locales/ml.json'
import te from './locales/te.json'
import kn from './locales/kn.json'
import fr from './locales/fr.json'
import de from './locales/de.json'

export type Dict = typeof en
export type TKey = keyof Dict
export type Localized = Partial<Record<LangCode, string>> & { en: string }

export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ta', label: 'தமிழ்', short: 'த' },
  { code: 'hi', label: 'हिन्दी', short: 'हि' },
  { code: 'ml', label: 'മലയാളം', short: 'മ' },
  { code: 'te', label: 'తెలుగు', short: 'తె' },
  { code: 'kn', label: 'ಕನ್ನಡ', short: 'ಕ' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
] as const

export type LangCode = (typeof LANGUAGES)[number]['code']

const DICTS: Record<LangCode, Partial<Dict>> = { en, ta, hi, ml, te, kn, fr, de }
const STORAGE_KEY = 'ns-lang'

type Ctx = {
  lang: LangCode
  setLang: (l: LangCode) => void
  t: (key: TKey) => string
  pick: (value: Localized | string | undefined) => string
}

const I18nContext = createContext<Ctx | null>(null)

function initialLang(): LangCode {
  const fromUrl = new URLSearchParams(location.search).get('lang') as LangCode | null
  if (fromUrl && fromUrl in DICTS) return fromUrl
  const saved = localStorage.getItem(STORAGE_KEY) as LangCode | null
  if (saved && saved in DICTS) return saved
  const nav = navigator.language.slice(0, 2) as LangCode
  return nav in DICTS ? nav : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dataset.lang = lang
    localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  const t = useCallback((key: TKey) => DICTS[lang][key] ?? en[key] ?? key, [lang])
  const pick = useCallback(
    (value: Localized | string | undefined) => (typeof value === 'string' ? value : (value?.[lang] ?? value?.en ?? '')),
    [lang],
  )

  const value = useMemo(() => ({ lang, setLang: setLangState, t, pick }), [lang, t, pick])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}
