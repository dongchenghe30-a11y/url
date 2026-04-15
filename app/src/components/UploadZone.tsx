import { useRef, useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'

interface UploadZoneProps {
  onFile: (file: File, dataUrl: string) => void
  accept?: string
}

export default function UploadZone({ onFile, accept = 'image/*' }: UploadZoneProps) {
  const { t } = useTranslation()
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  const handleFile = useCallback((file: File) => {
    const reader = new FileReader()
    reader.onload = e => {
      if (e.target?.result) onFile(file, e.target.result as string)
    }
    reader.readAsDataURL(file)
  }, [onFile])

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) handleFile(file)
  }, [handleFile])

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div
      className={`drop-zone ${dragging ? 'active' : ''}`}
      onDragOver={e => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={onInputChange} />
      <div className="flex flex-col items-center gap-3 pointer-events-none">
        <div className="w-12 h-12 rounded-full bg-sky-50 flex items-center justify-center">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="1.8">
            <polyline points="16,16 12,12 8,16"/>
            <line x1="12" y1="12" x2="12" y2="21"/>
            <path d="M20.39,18.39A5,5,0,0,0,18,9h-1.26A8,8,0,1,0,3,16.3"/>
          </svg>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-700">{t('upload.drag')}</p>
          <p className="text-sm text-gray-400 mt-0.5">{t('upload.or')} <span className="text-sky-500">{t('upload.browse')}</span></p>
        </div>
        <p className="text-xs text-gray-400">{t('upload.supports')}</p>
      </div>
    </div>
  )
}
