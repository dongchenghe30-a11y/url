import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function PrivacyPolicy() {
  const { t } = useTranslation()

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <Link to="/" className="text-sm text-gray-500 hover:text-gray-900 transition-colors inline-block mb-8">
        ← {t('nav.home')}
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('privacy.pageTitle')}</h1>
      <p className="text-xs text-gray-400 mb-8">{t('privacy.lastUpdated')}</p>

      <div className="prose-privacy space-y-6 text-sm text-gray-600 leading-relaxed">
        <p>{t('privacy.intro')}</p>

        <section>
          <h2>{t('privacy.section1Title')}</h2>
          <p>{t('privacy.section1P1')}</p>
          <ul>
            <li>{t('privacy.section1Li1')}</li>
            <li>{t('privacy.section1Li2')}</li>
            <li>{t('privacy.section1Li3')}</li>
          </ul>
        </section>

        <section>
          <h2>{t('privacy.section2Title')}</h2>
          <p>{t('privacy.section2P1')}</p>
          <ul>
            <li>{t('privacy.section2Li1')}</li>
            <li>{t('privacy.section2Li2')}</li>
            <li>{t('privacy.section2Li3')}</li>
          </ul>
        </section>

        <section>
          <h2>{t('privacy.section3Title')}</h2>
          <p>{t('privacy.section3P1')}</p>
        </section>

        <section>
          <h2>{t('privacy.section4Title')}</h2>
          <p>{t('privacy.section4P1')}</p>
          <p>{t('privacy.section4P2')}</p>
        </section>

        <section>
          <h2>{t('privacy.section5Title')}</h2>
          <p>{t('privacy.section5P1')}</p>
          <p>{t('privacy.section5P2')}</p>
        </section>

        <section>
          <h2>{t('privacy.section6Title')}</h2>
          <p>{t('privacy.section6P1')}</p>
        </section>

        <section>
          <h2>{t('privacy.section7Title')}</h2>
          <p>{t('privacy.section7P1')}</p>
          <p>{t('privacy.section7P2')}</p>
        </section>
      </div>
    </main>
  )
}
