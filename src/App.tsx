import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { I18nProvider } from './i18n'
import Home from './pages/Home'
import { ShopProvider } from './store/shop'

const About = lazy(() => import('./pages/About'))
const Category = lazy(() => import('./pages/Category'))
const Contact = lazy(() => import('./pages/Contact'))
const CustomOrder = lazy(() => import('./pages/CustomOrder'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Product = lazy(() => import('./pages/Product'))
const Search = lazy(() => import('./pages/Search'))
const Wishlist = lazy(() => import('./pages/Wishlist'))

export default function App() {
  return (
    <I18nProvider>
      <ShopProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="category/:slug" element={<Category />} />
              <Route path="product/:slug" element={<Product />} />
              <Route path="search" element={<Search />} />
              <Route path="wishlist" element={<Wishlist />} />
              <Route path="custom-order" element={<CustomOrder />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ShopProvider>
    </I18nProvider>
  )
}
