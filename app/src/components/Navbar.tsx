import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { SUPPORTED_LANGUAGES } from '../i18n'

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [langOpen, setLangOpen] = useState(false)

  const currentLang = SUPPORTED_LANGUAGES.find(l => l.code === i18n.language) || SUPPORTED_LANGUAGES[0]

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100" style={{backgroundColor:'#39A1D7'}}>
      <div className="max-w-5xl mx-auto px-4 h-12 flex items-center justify-between">
        {/* Logo — ultra minimal */}
        <Link to="/" className="flex items-center gap-2 text-white">
          <span className="text-sm font-medium tracking-tight">ImageURL</span>
          <span className="text-sm font-light opacity-80">.tools</span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-6">
          <a href="/#tools" className="text-xs text-white opacity-90 hover:opacity-100 transition-opacity">{t('nav.tools')}</a>
          <a href="/blog" className="text-xs text-white opacity-90 hover:opacity-100 transition-opacity">{t('nav.blog')}</a>
        </div>

        {/* Language */}
        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-1 text-xs text-white opacity-90 hover:opacity-100 transition-opacity px-2 py-1.5 rounded-md hover:bg-white/20"
          >
            <span>{currentLang.flag}</span>
            <span className="hidden sm:inline">{currentLang.code.toUpperCase()}</span>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>
          {langOpen && (
            <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg py-1 min-w-[130px] z-50">
              {SUPPORTED_LANGUAGES.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => { i18n.changeLanguage(lang.code); setLangOpen(false) }}
                  className={`w-full flex items-center gap-2 px-4 py-2 text-xs hover:bg-gray-50 transition-colors ${i18n.language === lang.code ? 'text-sky-600 font-medium' : 'text-gray-600'}`}
                >
                  <span>{lang.flag}</span>
                  <span>{t(`langNames.${lang.code}`)}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
