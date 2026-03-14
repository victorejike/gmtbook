'use client'
import { createClient } from '@/lib/supabase/client'

export async function uploadCelebrityImage(file: File, celebId: string): Promise<string | null> {
  const supabase = createClient()
  const ext = file.name.split('.').pop()
  const path = `${celebId}/profile.${ext}`

  // Resize & compress client-side before upload
  const compressed = await compressImage(file, 800, 0.85)

  const { error } = await supabase.storage
    .from('celebrity-images')
    .upload(path, compressed, { upsert: true, contentType: file.type })

  if (error) {
    console.error('Upload error:', error)
    return null
  }

  const { data } = supabase.storage.from('celebrity-images').getPublicUrl(path)
  return data.publicUrl
}

export async function uploadAvatar(file: File, userId: string): Promise<string | null> {
  const supabase = createClient()
  const ext = file.name.split('.').pop()
  const path = `${userId}/avatar.${ext}`

  const compressed = await compressImage(file, 400, 0.8)

  const { error } = await supabase.storage
    .from('avatars')
    .upload(path, compressed, { upsert: true, contentType: file.type })

  if (error) {
    console.error('Avatar upload error:', error)
    return null
  }

  const { data } = supabase.storage.from('avatars').getPublicUrl(path)
  return data.publicUrl
}

function compressImage(file: File, maxWidth: number, quality: number): Promise<File> {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = (e) => {
      const img = new Image()
      img.src = e.target?.result as string
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let width = img.width
        let height = img.height

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width)
          width = maxWidth
        }

        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')!
        ctx.drawImage(img, 0, 0, width, height)

        canvas.toBlob(
          (blob) => {
            if (blob) resolve(new File([blob], file.name, { type: file.type }))
            else resolve(file)
          },
          file.type,
          quality
        )
      }
    }
  })
}
