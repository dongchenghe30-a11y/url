import { useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import UploadZone from '../UploadZone'

type Position = 'topLeft' | 'topRight' | 'center' | 'bottomLeft' | 'bottomRight'

export default function WatermarkTool() {
  const { t } = useTranslation()
  const [src, setSrc] = useState('')
  const [originalName, setOriginalName] = useState('')
  const [text, setText] = useState('')
  const [position, setPosition] = useState<Position>('bottomRight')
  const [opacity, setOpacity] = useState(70)
  const [fontSize, setFontSize] = useState(24)
  const [color, setColor] = useState('#ffffff')
  const [result, setResult] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleFile = (file: File, dataUrl: string) => {
    setSrc(dataUrl)
    setOriginalName(file.name.replace(/\.[^.]+$/, ''))
    setResult('')
  }

  const apply = () => {
    if (!src || !text) return
    const img = new Image()
    img.onload = () => {
      const canvas = canvasRef.current!
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0)

      ctx.globalAlpha = opacity / 100
      ctx.font = `bold ${fontSize}px Inter, sans-serif`
      ctx.fillStyle = color

      const metrics = ctx.measureText(text)
      const tw = metrics.width
      const th = fontSize
      const pad = 20

      const positions: Record<Position, [number, number]> = {
        topLeft:     [pad, pad + th],
        topRight:    [canvas.width - tw - pad, pad + th],
        center:      [(canvas.width - tw) / 2, (canvas.height + th) / 2],
        bottomLeft:  [pad, canvas.height - pad],
        bottomRight: [canvas.width - tw - pad, canvas.height - pad],
      }

      const [x, y] = positions[position]
      ctx.fillText(text, x, y)
      ctx.globalAlpha = 1
      setResult(canvas.toDataURL('image/png'))
    }
    img.src = src
  }

  const download = () => {
    if (!result) return
    const a = document.createElement('a')
    a.href = result
    a.download = `watermark_${originalName}.png`
    a.click()
  }

  const positionKeys: Position[] = ['topLeft', 'topRight', 'center', 'bottomLeft', 'bottomRight']

  return (
    <div className="space-y-5">
      <canvas ref={canvasRef} className="hidden" />
      <UploadZone onFile={handleFile} />

      {src ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-500 block mb-1">{t('watermark.text')}</label>
              <input
                type="text" value={text} onChange={e => setText(e.target.value)}
                className="input-base" placeholder={t('watermark.defaultText')}
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">{t('watermark.color')}</label>
              <div className="flex gap-2">
                <input type="color" value={color} onChange={e => setColor(e.target.value)}
                  className="h-10 w-14 rounded-lg border border-gray-200 p-1 cursor-pointer" />
                <span className="text-sm text-gray-500 flex items-center">{color}</span>
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">{t('watermark.opacity')}: {opacity}%</label>
              <input type="range" min={10} max={100} value={opacity}
                onChange={e => setOpacity(Number(e.target.value))}
                className="w-full accent-sky-500" />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">{t('watermark.fontSize')}: {fontSize}px</label>
              <input type="range" min={12} max={120} value={fontSize}
                onChange={e => setFontSize(Number(e.target.value))}
                className="w-full accent-sky-500" />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-500 block mb-2">{t('watermark.position')}</label>
            <div className="grid grid-cols-3 gap-1.5 max-w-xs">
              {positionKeys.map(pos => (
                <button
                  key={pos}
                  onClick={() => setPosition(pos)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition-colors ${pos === 'center' ? 'col-start-2' : ''} ${position === pos ? 'bg-sky-500 text-white border-sky-500' : 'border-gray-200 text-gray-600 hover:border-sky-300'}`}
                >
                  {t(`watermark.positions.${pos}`)}
                </button>
              ))}
            </div>
          </div>

          {result && (
            <div className="rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center max-h-40">
              <img src={result} alt="watermarked" className="max-h-40 max-w-full object-contain" />
            </div>
          )}

          <div className="flex gap-3">
            <button onClick={apply} className="btn-primary flex-1">{t('watermark.apply')}</button>
            {result && <button onClick={download} className="btn-secondary flex-1">{t('watermark.download')}</button>}
          </div>
        </>
      ) : (
        <div className="bg-gray-50 rounded-xl p-5 space-y-2">
          <p className="text-sm font-medium text-gray-700">{t('watermark.howto')}</p>
          <p className="text-sm text-gray-500">{t('watermark.step1')}</p>
          <p className="text-sm text-gray-500">{t('watermark.step2')}</p>
          <p className="text-sm text-gray-500">{t('watermark.step3')}</p>
        </div>
      )}
    </div>
  )
}
