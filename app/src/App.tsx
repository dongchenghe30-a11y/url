import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import './i18n'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import BlogPage from './pages/BlogPage'
import ArticlePage from './pages/ArticlePage'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'

const SUPPORTED_LANGS = ['en', 'zh', 'es', 'fr', 'de', 'ja']
const LANG_NAMES: Record<string, string> = {
  en: 'English', zh: '中文', es: 'Español', fr: 'Français', de: 'Deutsch', ja: '日本語'
}

function HreflangHead({ lang }: { lang: string }) {
  useEffect(() => {
    // Dynamic <html lang> for SEO and accessibility
    document.documentElement.lang = lang
    // Update hreflang link tags
    SUPPORTED_LANGS.forEach(l => {
      let el = document.querySelector(`link[hreflang="${l}"]`) as HTMLLinkElement
      if (!el) {
        el = document.createElement('link')
        el.rel = 'alternate'
        el.setAttribute('hreflang', l)
        document.head.appendChild(el)
      }
      el.href = `${window.location.origin}/?lang=${l}`
    })
    // x-default
    let def = document.querySelector('link[hreflang="x-default"]') as HTMLLinkElement
    if (!def) {
      def = document.createElement('link')
      def.rel = 'alternate'
      def.setAttribute('hreflang', 'x-default')
      document.head.appendChild(def)
    }
    def.href = window.location.origin
  }, [lang])
  return null
}

export default function App() {
  const { i18n } = useTranslation()

  return (
    <BrowserRouter>
      <HreflangHead lang={i18n.language} />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<ArticlePage />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
