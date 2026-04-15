import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function TermsOfService() {
  const { t } = useTranslation()

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <Link to="/" className="text-sm text-gray-500 hover:text-gray-900 transition-colors inline-block mb-8">
        ← {t('nav.home')}
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('terms.pageTitle')}</h1>
      <p className="text-xs text-gray-400 mb-8">{t('terms.lastUpdated')}</p>

      <div className="prose-privacy space-y-6 text-sm text-gray-600 leading-relaxed">
        <p>{t('terms.intro')}</p>

        <section>
          <h2>{t('terms.section1Title')}</h2>
          <p>{t('terms.section1P1')}</p>
        </section>

        <section>
          <h2>{t('terms.section2Title')}</h2>
          <p>{t('terms.section2P1')}</p>
          <ul>
            <li>{t('terms.section2Li1')}</li>
            <li>{t('terms.section2Li2')}</li>
            <li>{t('terms.section2Li3')}</li>
            <li>{t('terms.section2Li4')}</li>
          </ul>
        </section>

        <section>
          <h2>{t('terms.section3Title')}</h2>
          <p>{t('terms.section3P1')}</p>
        </section>

        <section>
          <h2>{t('terms.section4Title')}</h2>
          <p>{t('terms.section4P1')}</p>
          <p>{t('terms.section4P2')}</p>
        </section>

        <section>
          <h2>{t('terms.section5Title')}</h2>
          <p>{t('terms.section5P1')}</p>
        </section>

        <section>
          <h2>{t('terms.section6Title')}</h2>
          <p>{t('terms.section6P1')}</p>
        </section>

        <section>
          <h2>{t('terms.section7Title')}</h2>
          <p>{t('terms.section7P1')}</p>
        </section>

        <section>
          <h2>{t('terms.section8Title')}</h2>
          <p>{t('terms.section8P1')}</p>
        </section>
      </div>
    </main>
  )
}
