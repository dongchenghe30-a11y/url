import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function BlogPage() {
  const { t } = useTranslation()
  const articles = t('blog.articles', { returnObjects: true }) as Array<{
    id: string; title: string; excerpt: string; date: string; category: string
  }>

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="section-title text-3xl">{t('blog.title')}</h1>
        <p className="section-subtitle mt-2">{t('blog.subtitle')}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {articles.map(article => (
          <Link
            key={article.id}
            to={`/blog/${article.id}`}
            className="tool-card block hover:border-sky-200 group"
          >
            <span className="inline-block bg-sky-50 text-sky-600 text-xs font-medium px-2.5 py-1 rounded-full mb-3">
              {article.category}
            </span>
            <h2 className="font-semibold text-gray-900 mb-2 text-sm leading-snug group-hover:text-sky-600 transition-colors">
              {article.title}
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed mb-3">{article.excerpt}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">{article.date}</span>
              <span className="text-xs text-sky-500 font-medium">{t('blog.readMore')} →</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
