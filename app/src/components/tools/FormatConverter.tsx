import { useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import UploadZone from '../UploadZone'

const FORMATS = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp']
const FORMAT_LABELS: Record<string, string> = {
  'image/jpeg': 'JPG',
  'image/png': 'PNG',
  'image/webp': 'WebP',
  'image/gif': 'GIF',
  'image/bmp': 'BMP',
}

export default function FormatConverter() {
  const { t } = useTranslation()
  const [src, setSrc] = useState('')
  const [originalName, setOriginalName] = useState('')
  const [outputFormat, setOutputFormat] = useState('image/png')
  const [result, setResult] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleFile = (file: File, dataUrl: string) => {
    setSrc(dataUrl)
    setOriginalName(file.name.replace(/\.[^.]+$/, ''))
    setResult('')
  }

  const convert = () => {
    if (!src) return
    const img = new Image()
    img.onload = () => {
      const canvas = canvasRef.current!
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')!
      if (outputFormat === 'image/jpeg') {
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }
      ctx.drawImage(img, 0, 0)
      setResult(canvas.toDataURL(outputFormat, 0.92))
    }
    img.src = src
  }

  const download = () => {
    if (!result) return
    const ext = FORMAT_LABELS[outputFormat].toLowerCase()
    const a = document.createElement('a')
    a.href = result
    a.download = `${originalName}.${ext}`
    a.click()
  }

  return (
    <div className="space-y-5">
      <canvas ref={canvasRef} className="hidden" />
      <UploadZone onFile={handleFile} />

      {src ? (
        <>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">{t('convert.outputFormat')}</label>
            <div className="flex flex-wrap gap-2">
              {FORMATS.map(fmt => (
                <button
                  key={fmt}
                  onClick={() => { setOutputFormat(fmt); setResult('') }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${outputFormat === fmt ? 'bg-sky-500 text-white border-sky-500' : 'border-gray-200 text-gray-600 hover:border-sky-400'}`}
                >
                  {FORMAT_LABELS[fmt]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-gray-500 mb-2">{t('compress.original')}</p>
              <div className="bg-gray-50 rounded-xl overflow-hidden h-28 flex items-center justify-center">
                <img src={src} alt="original" className="max-h-28 max-w-full object-contain" />
              </div>
            </div>
            {result && (
              <div>
                <p className="text-xs text-gray-500 mb-2">{FORMAT_LABELS[outputFormat]}</p>
                <div className="bg-gray-50 rounded-xl overflow-hidden h-28 flex items-center justify-center">
                  <img src={result} alt="converted" className="max-h-28 max-w-full object-contain" />
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <button onClick={convert} className="btn-primary flex-1">{t('convert.convert')}</button>
            {result && <button onClick={download} className="btn-secondary flex-1">{t('convert.download')}</button>}
          </div>
        </>
      ) : (
        <div className="bg-gray-50 rounded-xl p-5 space-y-2">
          <p className="text-sm font-medium text-gray-700">{t('convert.howto')}</p>
          <p className="text-sm text-gray-500">{t('convert.step1')}</p>
          <p className="text-sm text-gray-500">{t('convert.step2')}</p>
          <p className="text-sm text-gray-500">{t('convert.step3')}</p>
        </div>
      )}
    </div>
  )
}
