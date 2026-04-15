import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import UploadZone from '../UploadZone'

export default function ImageResizer() {
  const { t } = useTranslation()
  const [src, setSrc] = useState('')
  const [originalName, setOriginalName] = useState('')
  const [origW, setOrigW] = useState(0)
  const [origH, setOrigH] = useState(0)
  const [width, setWidth] = useState(0)
  const [height, setHeight] = useState(0)
  const [lock, setLock] = useState(true)
  const [result, setResult] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleFile = (file: File, dataUrl: string) => {
    const img = new Image()
    img.onload = () => {
      setOrigW(img.width)
      setOrigH(img.height)
      setWidth(img.width)
      setHeight(img.height)
      setSrc(dataUrl)
      setResult('')
    }
    img.src = dataUrl
    setOriginalName(file.name.replace(/\.[^.]+$/, ''))
  }

  const handleW = (v: number) => {
    setWidth(v)
    if (lock && origW) setHeight(Math.round(v * origH / origW))
  }
  const handleH = (v: number) => {
    setHeight(v)
    if (lock && origH) setWidth(Math.round(v * origW / origH))
  }

  const resize = () => {
    if (!src) return
    const img = new Image()
    img.onload = () => {
      const canvas = canvasRef.current!
      canvas.width = width
      canvas.height = height
      canvas.getContext('2d')!.drawImage(img, 0, 0, width, height)
      setResult(canvas.toDataURL('image/png'))
    }
    img.src = src
  }

  const download = () => {
    if (!result) return
    const a = document.createElement('a')
    a.href = result
    a.download = `${originalName}_${width}x${height}.png`
    a.click()
  }

  return (
    <div className="space-y-5">
      <canvas ref={canvasRef} className="hidden" />
      <UploadZone onFile={handleFile} />

      {src ? (
        <>
          <div className="flex gap-3 items-end">
            <div className="flex-1">
              <label className="text-xs text-gray-500 block mb-1">{t('resize.width')} ({t('resize.px')})</label>
              <input
                type="number" value={width} min={1} max={10000}
                onChange={e => handleW(Number(e.target.value))}
                className="input-base"
              />
            </div>
            <button
              onClick={() => setLock(!lock)}
              className={`mb-0.5 p-2.5 rounded-xl border transition-colors ${lock ? 'bg-sky-50 border-sky-300 text-sky-500' : 'border-gray-200 text-gray-400'}`}
              title={t('resize.lockAspect')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {lock
                  ? <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>
                  : <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></>
                }
              </svg>
            </button>
            <div className="flex-1">
              <label className="text-xs text-gray-500 block mb-1">{t('resize.height')} ({t('resize.px')})</label>
              <input
                type="number" value={height} min={1} max={10000}
                onChange={e => handleH(Number(e.target.value))}
                className="input-base"
              />
            </div>
          </div>

          <p className="text-xs text-gray-400">{t('compress.original')}: {origW} × {origH}px</p>

          {result && (
            <div className="rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center max-h-40">
              <img src={result} alt="resized" className="max-h-40 max-w-full object-contain" />
            </div>
          )}

          <div className="flex gap-3">
            <button onClick={resize} className="btn-primary flex-1">{t('resize.resize')}</button>
            {result && <button onClick={download} className="btn-secondary flex-1">{t('resize.download')}</button>}
          </div>
        </>
      ) : (
        <div className="bg-gray-50 rounded-xl p-5 space-y-2">
          <p className="text-sm font-medium text-gray-700">{t('resize.howto')}</p>
          <p className="text-sm text-gray-500">{t('resize.step1')}</p>
          <p className="text-sm text-gray-500">{t('resize.step2')}</p>
          <p className="text-sm text-gray-500">{t('resize.step3')}</p>
        </div>
      )}
    </div>
  )
}
