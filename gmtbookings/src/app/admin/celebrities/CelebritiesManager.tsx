'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { uploadCelebrityImage } from '@/lib/upload'
import { CELEBRITY_CATEGORIES } from '@/lib/utils'
import StatusBadge from '@/components/ui/StatusBadge'
import ImageUpload from '@/components/ui/ImageUpload'
import type { Celebrity } from '@/types'

const schema = z.object({
  name: z.string().min(2),
  category: z.string().min(1),
  nationality: z.string().optional(),
  fee_range: z.string().optional(),
  bio: z.string().optional(),
  services: z.string().optional(),
  status: z.enum(['active', 'pending', 'inactive']),
  featured: z.boolean().optional(),
})
type FormData = z.infer<typeof schema>

export default function CelebritiesManager({ initialCelebrities }: { initialCelebrities: Celebrity[] }) {
  const [celebrities, setCelebrities] = useState(initialCelebrities)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [pendingImage, setPendingImage] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { status: 'active', featured: false },
  })

  const openAdd = () => { reset({ status: 'active', featured: false }); setEditingId(null); setShowForm(true) }
  const openEdit = (c: Celebrity) => {
    setValue('name', c.name)
    setValue('category', c.category)
    setValue('nationality', c.nationality || '')
    setValue('fee_range', c.fee_range || '')
    setValue('bio', c.bio || '')
    setValue('services', c.services?.join(', ') || '')
    setValue('status', c.status)
    setValue('featured', c.featured)
    setEditingId(c.id)
    setShowForm(true)
  }

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    const servicesArr = data.services
      ? data.services.split(',').map(s => s.trim()).filter(Boolean)
      : []

    if (editingId) {
      const { data: updated, error } = await supabase
        .from('celebrities')
        .update({ ...data, services: servicesArr })
        .eq('id', editingId)
        .select()
        .single()

      if (error) { toast.error(error.message); setLoading(false); return }

      // Upload image if pending
      if (pendingImage) {
        const url = await uploadCelebrityImage(pendingImage, editingId)
        if (url) {
          await supabase.from('celebrities').update({ image_url: url }).eq('id', editingId)
          updated.image_url = url
        }
      }

      setCelebrities(prev => prev.map(c => c.id === editingId ? { ...c, ...updated } : c))
      toast.success('Celebrity updated!')
    } else {
      // Insert with a temp slug (trigger will auto-set)
      const { data: created, error } = await supabase
        .from('celebrities')
        .insert({ ...data, services: servicesArr, slug: data.name.toLowerCase().replace(/\s+/g, '-') })
        .select()
        .single()

      if (error) { toast.error(error.message); setLoading(false); return }

      // Upload image
      if (pendingImage) {
        const url = await uploadCelebrityImage(pendingImage, created.id)
        if (url) {
          await supabase.from('celebrities').update({ image_url: url }).eq('id', created.id)
          created.image_url = url
        }
      }

      setCelebrities(prev => [created, ...prev])
      toast.success(`${created.name} added to roster!`)
    }

    setLoading(false)
    setShowForm(false)
    setPendingImage(null)
    reset()
  }

  const deleteCeleb = async (id: string, name: string) => {
    if (!confirm(`Delete ${name}? This cannot be undone.`)) return
    await supabase.from('celebrities').delete().eq('id', id)
    setCelebrities(prev => prev.filter(c => c.id !== id))
    toast.success(`${name} removed.`)
  }

  return (
    <div className="p-10">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="font-display text-4xl font-light text-cream">
            Celebrity <span className="text-gold">Roster</span>
          </h1>
          <p className="text-cream/40 text-sm mt-1">{celebrities.length} celebrities total</p>
        </div>
        <button onClick={openAdd} className="btn-gold flex items-center gap-2 py-3 px-6 text-sm">
          <Plus size={16} /> Add Celebrity
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-dark border border-gold/25 p-8 mb-10 relative">
          <button onClick={() => setShowForm(false)} className="absolute top-5 right-5 text-cream/40 hover:text-gold">
            <X size={18} />
          </button>
          <h2 className="font-display text-2xl font-light text-cream mb-6">
            {editingId ? 'Edit' : 'Add New'} <span className="text-gold">Celebrity</span>
          </h2>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Image upload */}
              <div>
                <ImageUpload
                  label="Profile Photo"
                  currentUrl={editingId ? celebrities.find(c => c.id === editingId)?.image_url : undefined}
                  onUpload={async (file) => { setPendingImage(file) }}
                  aspectRatio="aspect-[3/4]"
                />
              </div>

              {/* Fields */}
              <div className="md:col-span-2 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Celebrity Name *</label>
                    <input {...register('name')} placeholder="Full name" className="form-input" />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="form-label">Category *</label>
                    <select {...register('category')} className="form-select">
                      <option value="">Select category</option>
                      {CELEBRITY_CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                    {errors.category && <p className="text-red-400 text-xs mt-1">Required</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Nationality</label>
                    <input {...register('nationality')} placeholder="e.g. American" className="form-input" />
                  </div>
                  <div>
                    <label className="form-label">Fee Range</label>
                    <input {...register('fee_range')} placeholder="e.g. $50K – $100K" className="form-input" />
                  </div>
                </div>

                <div>
                  <label className="form-label">Bio / Description</label>
                  <textarea {...register('bio')} rows={3} placeholder="Short biography..." className="form-input resize-none" />
                </div>

                <div>
                  <label className="form-label">Services (comma-separated)</label>
                  <input {...register('services')} placeholder="Events, Meet & Greet, Video Messages" className="form-input" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Status</label>
                    <select {...register('status')} className="form-select">
                      <option value="active">Active</option>
                      <option value="pending">Pending Review</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <div className="flex items-end pb-1">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" {...register('featured')} className="w-4 h-4 accent-gold" />
                      <span className="form-label mb-0">Mark as Featured</span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowForm(false)} className="btn-outline flex-1 py-3 text-sm">Cancel</button>
                  <button type="submit" disabled={loading} className="btn-gold flex-1 py-3 text-sm disabled:opacity-60">
                    {loading ? 'Saving…' : editingId ? 'Update Celebrity →' : 'Add to Roster →'}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div className="bg-dark border border-gold/15 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gold/15">
                {['Celebrity', 'Category', 'Nationality', 'Fee', 'Featured', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-[0.65rem] tracking-[0.2em] uppercase text-gold px-6 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {celebrities.map(c => (
                <tr key={c.id} className="border-b border-gold/5 hover:bg-gold/2 transition-colors">
                  <td className="px-6 py-4 text-sm text-cream font-medium">{c.name}</td>
                  <td className="px-6 py-4 text-sm text-cream/60">{c.category}</td>
                  <td className="px-6 py-4 text-sm text-cream/50">{c.nationality || '—'}</td>
                  <td className="px-6 py-4 text-sm text-gold">{c.fee_range}</td>
                  <td className="px-6 py-4 text-sm text-cream/50">{c.featured ? '✓' : '—'}</td>
                  <td className="px-6 py-4"><StatusBadge status={c.status} /></td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(c)} className="btn-ghost py-1 px-3 flex items-center gap-1">
                        <Pencil size={12} /> Edit
                      </button>
                      <button
                        onClick={() => deleteCeleb(c.id, c.name)}
                        className="text-red-400/60 hover:text-red-400 border border-red-400/20 hover:border-red-400/50 px-3 py-1 text-xs transition-all flex items-center gap-1"
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {celebrities.length === 0 && (
            <p className="text-center text-cream/30 py-12 text-sm">No celebrities yet. Add one above.</p>
          )}
        </div>
      </div>
    </div>
  )
}
