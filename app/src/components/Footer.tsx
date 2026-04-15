import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="mt-16" style={{backgroundColor:'#39A1D7'}}>
      <div className="max-w-xl mx-auto px-4 py-6 flex items-center justify-between">
        <span className="text-xs text-white opacity-80">{t('footer.copyright')}</span>
        <div className="flex gap-4">
          <Link to="/blog" className="text-xs text-white opacity-80 hover:opacity-100 transition-opacity">{t('nav.blog')}</Link>
          <Link to="/privacy" className="text-xs text-white opacity-80 hover:opacity-100 transition-opacity">{t('footer.privacy')}</Link>
          <Link to="/terms" className="text-xs text-white opacity-80 hover:opacity-100 transition-opacity">{t('footer.terms')}</Link>
        </div>
      </div>
    </footer>
  )
}
