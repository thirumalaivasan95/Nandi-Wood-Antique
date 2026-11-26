import categoriesData from '../data/categories.json'
import productsData from '../data/products.json'
import siteData from '../data/site.json'
import type { Localized } from '../i18n'

export type Motif =
  | 'door' | 'pillar' | 'window' | 'mandapam' | 'lotus' | 'sofa' | 'chair' | 'bed' | 'cabinet'
  | 'mirror' | 'petti' | 'dining' | 'panel' | 'bell' | 'elephant' | 'nandi' | 'lamp' | 'peacock' | 'swing'

export type Tag = 'new' | 'best' | 'deal' | 'limited'

export type SubCategory = { slug: string; name: Localized }
export type Category = { slug: string; motif: Motif; name: Localized; subs: SubCategory[] }

export type Product = {
  slug: string
  category: string
  sub: string
  motif: Motif
  name: Localized
  price: number
  mrp?: number
  size: string
  wood: string
  tags: Tag[]
  rating: number
  reviews: number
  leadTime: string
  description: Localized
  images: string[]
}

export const site = siteData
export const categories = categoriesData as Category[]
export const products = productsData as Product[]

export const getCategory = (slug?: string) => categories.find((c) => c.slug === slug)
export const getProduct = (slug?: string) => products.find((p) => p.slug === slug)
export const byTag = (tag: Tag) => products.filter((p) => p.tags.includes(tag))
export const inCategory = (slug: string) => products.filter((p) => p.category === slug)

export const discount = (p: Product) => (p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0)

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
export const formatPrice = (n: number) => inr.format(n)

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
