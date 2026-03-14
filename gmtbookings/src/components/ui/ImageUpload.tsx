'use client'
import { useState, useRef, useCallback } from 'react'
import Image from 'next/image'
import { Upload, X, ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  currentUrl?: string
  onUpload: (file: File) => Promise<void>
  label?: string
  aspectRatio?: string
}

export default function ImageUpload({ currentUrl, onUpload, label = 'Upload Image', aspectRatio = 'aspect-[3/4]' }: Props) {
  const [preview, setPreview] = useState<string | null>(currentUrl || null)
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) return
    // Show preview
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target?.result as string)
    reader.readAsDataURL(file)
    // Upload
    setUploading(true)
    await onUpload(file)
    setUploading(false)
  }, [onUpload])

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }, [handleFile])

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  return (
    <div className="space-y-2">
      {label && <label className="form-label">{label}</label>}

      <div
        className={cn(
          'relative border-2 border-dashed transition-all duration-200 cursor-pointer overflow-hidden',
          aspectRatio,
          dragging ? 'border-gold bg-gold/5' : 'border-gold/25 hover:border-gold/50 bg-dark-2'
        )}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        {preview ? (
          <>
            <Image src={preview} alt="Preview" fill className="object-cover" />
            {uploading && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <div className="text-gold text-sm tracking-widest animate-pulse">Uploading…</div>
              </div>
            )}
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setPreview(null) }}
              className="absolute top-2 right-2 bg-black/70 text-cream hover:text-gold p-1 rounded-full"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-cream/30">
            {dragging ? (
              <Upload size={32} className="text-gold" />
            ) : (
              <ImageIcon size={32} />
            )}
            <p className="text-xs tracking-wider text-center px-4">
              {dragging ? 'Drop to upload' : 'Click or drag & drop\nJPG, PNG, WebP'}
            </p>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={onInputChange}
      />
      <p className="text-[0.65rem] text-cream/30 tracking-wider">Max 5MB · JPG, PNG, or WebP</p>
    </div>
  )
}
