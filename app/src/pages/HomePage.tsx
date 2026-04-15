import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import UrlGenerator from '../components/tools/UrlGenerator'
import ImageCompressor from '../components/tools/ImageCompressor'
import FormatConverter from '../components/tools/FormatConverter'
import ImageResizer from '../components/tools/ImageResizer'
import WatermarkTool from '../components/tools/WatermarkTool'
import Base64Tool from '../components/tools/Base64Tool'

type ToolKey = 'url' | 'compress' | 'convert' | 'resize' | 'watermark' | 'base64'

const TOOL_KEYS: ToolKey[] = ['url', 'compress', 'convert', 'resize', 'watermark', 'base64']

const TOOL_COMP: Record<ToolKey, JSX.Element> = {
  url:       <UrlGenerator />,
  compress:  <ImageCompressor />,
  convert:   <FormatConverter />,
  resize:    <ImageResizer />,
  watermark: <WatermarkTool />,
  base64:    <Base64Tool />,
}

// SVG icons keyed by tool
const ICONS: Record<ToolKey, JSX.Element> = {
  url: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
  compress: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  convert: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>,
  resize: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>,
  watermark: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  base64: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
}

const TOOL_TAB_KEYS: Record<ToolKey, string> = {
  url: 'tools.urlGen.tab',
  compress: 'tools.compress.tab',
  convert: 'tools.convert.tab',
  resize: 'tools.resize.tab',
  watermark: 'tools.watermark.tab',
  base64: 'tools.base64.tab',
}

export default function HomePage() {
  const { t } = useTranslation()
  const [active, setActive] = useState<ToolKey>('url')

  return (
    <main className="max-w-xl mx-auto px-4 py-10">
      {/* Tool tab bar */}
      <div className="flex gap-1 mb-8">
        {TOOL_KEYS.map(key => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap flex-shrink-0 transition-all ${
              active === key
                ? 'bg-gray-900 text-white'
                : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            {ICONS[key]}
            <span>{t(TOOL_TAB_KEYS[key])}</span>
          </button>
        ))}
      </div>

      {/* Tool panel */}
      <div>
        {TOOL_COMP[active]}
      </div>
    </main>
  )
}
