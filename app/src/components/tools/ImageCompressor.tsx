import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import UploadZone from '../UploadZone'

export default function ImageCompressor() {
  const { t } = useTranslation()
  const [original, setOriginal] = useState<{ src: string; size: number; name: string } | null>(null)
  const [compressed, setCompressed] = useState<{ src: string; size: number } | null>(null)
  const [quality, setQuality] = useState(80)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleFile = (file: File, dataUrl: string) => {
    setOriginal({ src: dataUrl, size: file.size, name: file.name })
    setCompressed(null)
  }

  const compress = () => {
    if (!original) return
    const img = new Image()
    img.onload = () => {
      const canvas = canvasRef.current!
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0)
      const dataUrl = canvas.toDataURL('image/jpeg', quality / 100)
      const byteString = atob(dataUrl.split(',')[1])
      setCompressed({ src: dataUrl, size: byteString.length })
    }
    img.src = original.src
  }

  useEffect(() => { if (original) compress() }, [quality, original])

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / 1024 / 1024).toFixed(2) + ' MB'
  }

  const savedPct = original && compressed
    ? Math.round((1 - compressed.size / original.size) * 100)
    : 0

  const download = () => {
    if (!compressed) return
    const a = document.createElement('a')
    a.href = compressed.src
    a.download = `compressed_${original?.name || 'image'}.jpg`
    a.click()
  }

  return (
    <div className="space-y-5">
      <canvas ref={canvasRef} className="hidden" />
      <UploadZone onFile={handleFile} />

      {original ? (
        <>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">{t('compress.quality')}: <span className="font-semibold text-gray-900">{quality}%</span></span>
            </div>
            <input
              type="range" min={10} max={100} value={quality}
              onChange={e => setQuality(Number(e.target.value))}
              className="w-full accent-sky-500"
            />
            <p className="text-xs text-gray-400 mt-1">{t('compress.adjustQuality')}</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">{t('compress.original')}</p>
              <p className="text-sm font-semibold text-gray-900">{formatSize(original.size)}</p>
            </div>
            <div className="bg-sky-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">{t('compress.saved')}</p>
              <p className="text-sm font-semibold text-sky-600">{savedPct > 0 ? `-${savedPct}%` : '—'}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">{t('compress.compressed')}</p>
              <p className="text-sm font-semibold text-gray-900">{compressed ? formatSize(compressed.size) : '—'}</p>
            </div>
          </div>

          {compressed && (
            <div className="rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center max-h-40">
              <img src={compressed.src} alt="compressed" className="max-h-40 max-w-full object-contain" />
            </div>
          )}

          <button onClick={download} disabled={!compressed} className="btn-primary w-full">
            {t('compress.download')}
          </button>
        </>
      ) : (
        <div className="bg-gray-50 rounded-xl p-5 space-y-2">
          <p className="text-sm font-medium text-gray-700">{t('compress.howto')}</p>
          <p className="text-sm text-gray-500">{t('compress.step1')}</p>
          <p className="text-sm text-gray-500">{t('compress.step2')}</p>
          <p className="text-sm text-gray-500">{t('compress.step3')}</p>
        </div>
      )}
    </div>
  )
}
