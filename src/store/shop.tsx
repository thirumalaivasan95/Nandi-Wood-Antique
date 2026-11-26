import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getProduct, type Product } from '../lib/catalog'

type CartLine = { slug: string; qty: number }
type Ctx = {
  cart: (CartLine & { product: Product })[]
  wishlist: Product[]
  cartCount: number
  subtotal: number
  drawerOpen: boolean
  setDrawerOpen: (v: boolean) => void
  addToCart: (slug: string, qty?: number) => void
  setQty: (slug: string, qty: number) => void
  removeFromCart: (slug: string) => void
  clearCart: () => void
  toggleWishlist: (slug: string) => void
  inWishlist: (slug: string) => boolean
}

const ShopContext = createContext<Ctx | null>(null)

function usePersisted<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : fallback
    } catch {
      return fallback
    }
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
  return [value, setValue] as const
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = usePersisted<CartLine[]>('ns-cart', [])
  const [wish, setWish] = usePersisted<string[]>('ns-wishlist', [])
  const [drawerOpen, setDrawerOpen] = useState(false)

  const value = useMemo<Ctx>(() => {
    const cart = lines.flatMap((l) => {
      const product = getProduct(l.slug)
      return product ? [{ ...l, product }] : []
    })
    return {
      cart,
      wishlist: wish.flatMap((s) => getProduct(s) ?? []),
      cartCount: cart.reduce((n, l) => n + l.qty, 0),
      subtotal: cart.reduce((n, l) => n + l.qty * l.product.price, 0),
      drawerOpen,
      setDrawerOpen,
      addToCart: (slug, qty = 1) => {
        setLines((ls) => {
          const found = ls.find((l) => l.slug === slug)
          return found ? ls.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l)) : [...ls, { slug, qty }]
        })
        setDrawerOpen(true)
      },
      setQty: (slug, qty) => setLines((ls) => ls.map((l) => (l.slug === slug ? { ...l, qty: Math.max(1, qty) } : l))),
      removeFromCart: (slug) => setLines((ls) => ls.filter((l) => l.slug !== slug)),
      clearCart: () => setLines([]),
      toggleWishlist: (slug) => setWish((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug])),
      inWishlist: (slug) => wish.includes(slug),
    }
  }, [lines, wish, drawerOpen, setLines, setWish])

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used inside ShopProvider')
  return ctx
}
