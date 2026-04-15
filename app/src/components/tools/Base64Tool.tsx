import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import UploadZone from '../UploadZone'

export default function Base64Tool() {
  const { t } = useTranslation()
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [src, setSrc] = useState('')
  const [base64, setBase64] = useState('')
  const [decodedSrc, setDecodedSrc] = useState('')
  const [copied, setCopied] = useState(false)
  const [b64Input, setB64Input] = useState('')

  const handleFile = (_file: File, dataUrl: string) => {
    setSrc(dataUrl)
    setBase64(dataUrl)
  }

  const copy = () => {
    navigator.clipboard.writeText(base64)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const decode = () => {
    try {
      const trimmed = b64Input.trim()
      const src = trimmed.startsWith('data:') ? trimmed : `data:image/png;base64,${trimmed}`
      setDecodedSrc(src)
    } catch (e) {
      setDecodedSrc('')
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex bg-gray-100 rounded-xl p-1 gap-1">
        <button
          onClick={() => setMode('encode')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'encode' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
        >
          {t('base64.encode')}
        </button>
        <button
          onClick={() => setMode('decode')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'decode' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
        >
          {t('base64.decode')}
        </button>
      </div>

      {mode === 'encode' ? (
        <>
          <UploadZone onFile={handleFile} />
          {src ? (
            <>
              <div className="rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center max-h-32">
                <img src={src} alt="preview" className="max-h-32 max-w-full object-contain" />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs text-gray-500">{t('base64.result')}</label>
                  <button onClick={copy} className="text-xs text-sky-500 hover:text-sky-600 font-medium">
                    {copied ? t('base64.copied') : t('base64.copy')}
                  </button>
                </div>
                <textarea
                  readOnly value={base64}
                  className="input-base font-mono text-xs h-24 resize-none"
                />
                <p className="text-xs text-gray-400 mt-1">{t('base64.note')}</p>
              </div>
            </>
          ) : (
            <div className="bg-gray-50 rounded-xl p-5 space-y-2">
              <p className="text-sm font-medium text-gray-700">{t('base64.howto')}</p>
              <p className="text-sm text-gray-500">{t('base64.step1')}</p>
              <p className="text-sm text-gray-500">{t('base64.step2')}</p>
              <p className="text-sm text-gray-500">{t('base64.step3')}</p>
            </div>
          )}
        </>
      ) : (
        <>
          <div>
            <label className="text-xs text-gray-500 block mb-1">{t('base64.decode')}</label>
            <textarea
              value={b64Input} onChange={e => setB64Input(e.target.value)}
              className="input-base font-mono text-xs h-28 resize-none"
              placeholder={t('base64.inputBase64')}
            />
          </div>
          <button onClick={decode} className="btn-primary w-full">{t('base64.decode')}</button>
          {decodedSrc && (
            <div className="rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center max-h-48">
              <img src={decodedSrc} alt="decoded" className="max-h-48 max-w-full object-contain"
                onError={() => setDecodedSrc('')}
              />
            </div>
          )}
        </>
      )}
    </div>
  )
}
