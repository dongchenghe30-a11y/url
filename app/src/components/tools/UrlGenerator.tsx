import { useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'

export default function UrlGenerator() {
  const { t } = useTranslation()
  const [uploading, setUploading] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [imageName, setImageName] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState<string | null>(null)
  const [tab, setTab] = useState<'direct' | 'markdown' | 'html'>('direct')
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  const uploadFile = async (file: File) => {
    setError('')
    setImageName(file.name)
    setUploading(true)

    const formData = new FormData()
    formData.append('image', file)

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || t('upload.error'))
        return
      }
      setImageUrl(data.url)
    } catch {
      setError(t('upload.networkError'))
    } finally {
      setUploading(false)
    }
  }

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError(t('upload.selectImage'))
      return
    }
    uploadFile(file)
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
    if (inputRef.current) inputRef.current.value = ''
  }

  const getCode = () => {
    if (tab === 'direct') return imageUrl
    if (tab === 'markdown') return `![${imageName}](${imageUrl})`
    return `<img src="${imageUrl}" alt="${imageName}" />`
  }

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="space-y-4">
      {/* Upload zone */}
      <div
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
          dragging ? 'border-sky-400 bg-sky-50' : 'border-gray-200 hover:border-sky-400'
        }`}
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onInputChange} />
        <div className="flex flex-col items-center gap-2 pointer-events-none">
          {uploading ? (
            <>
              <div className="w-10 h-10 rounded-full border-2 border-sky-400 border-t-transparent animate-spin" />
              <p className="text-sm text-gray-500">{t('upload.uploading')}</p>
            </>
          ) : (
            <>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.8">
                <polyline points="16,16 12,12 8,16" />
                <line x1="12" y1="12" x2="12" y2="21" />
                <path d="M20.39,18.39A5,5,0,0,0,18,9h-1.26A8,8,0,1,0,3,16.3" />
              </svg>
              <p className="text-sm font-medium text-gray-700">{t('upload.drag')}</p>
              <p className="text-sm text-gray-400">{t('upload.or')} <span className="text-sky-500">{t('upload.browse')}</span></p>
            </>
          )}
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>
      )}

      {imageUrl ? (
        <div className="space-y-4">
          {/* Preview */}
          <div className="rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center max-h-48">
            <img src={imageUrl} alt="preview" className="max-h-48 max-w-full object-contain" />
          </div>

          {/* Tab selector */}
          <div className="flex bg-gray-50 rounded-xl p-1 gap-1">
            {(['direct', 'markdown', 'html'] as const).map(tabKey => (
              <button
                key={tabKey}
                onClick={() => setTab(tabKey)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  tab === tabKey ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'
                }`}
              >
                {tabKey === 'direct' ? t('urlGen.directLink') : tabKey === 'markdown' ? t('urlGen.markdown') : t('urlGen.html')}
              </button>
            ))}
          </div>

          {/* URL output */}
          <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
            {/* URL text */}
            <code className="flex-1 text-xs font-mono text-gray-700 truncate" title={getCode()}>
              {getCode()}
            </code>
            
            {/* Copy button */}
            <button
              onClick={() => copy(getCode(), tab)}
              className="btn-primary py-1.5 px-4 text-xs flex-shrink-0 flex items-center gap-1.5"
            >
              {copied === tab ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                  {t('urlGen.copied')}
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                  {t('urlGen.copy')}
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-gray-50 rounded-xl p-6 space-y-2">
          <p className="text-sm font-medium text-gray-700">{t('urlGen.howto')}</p>
          <p className="text-sm text-gray-500">{t('urlGen.step1')}</p>
          <p className="text-sm text-gray-500">{t('urlGen.step2')}</p>
          <p className="text-sm text-gray-500">{t('urlGen.step3')}</p>
        </div>
      )}
    </div>
  )
}
