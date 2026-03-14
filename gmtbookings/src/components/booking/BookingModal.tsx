'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X } from 'lucide-react'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase/client'
import { EVENT_TYPES, BUDGET_RANGES } from '@/lib/utils'
import type { Celebrity } from '@/types'

const schema = z.object({
  event_type: z.string().min(1, 'Select an event type'),
  event_date: z.string().min(1, 'Select a date'),
  event_location: z.string().min(2, 'Enter event location'),
  budget_range: z.string().optional(),
  notes: z.string().optional(),
})

type FormData = z.infer<typeof schema>

interface Props {
  celebrity: Celebrity
  onClose: () => void
}

export default function BookingModal({ celebrity, onClose }: Props) {
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { toast.error('Please sign in to book'); setLoading(false); return }

    const { error } = await supabase.from('bookings').insert({
      user_id: user.id,
      celebrity_id: celebrity.id,
      ...data,
    })

    setLoading(false)
    if (error) { toast.error('Failed to submit. Please try again.'); return }
    toast.success(`Booking request for ${celebrity.name} submitted! We'll contact you within 24 hours.`)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-dark border border-gold/30 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between p-8 border-b border-gold/15">
          <div>
            <h2 className="font-display text-3xl font-light text-cream">
              Book <span className="text-gold">{celebrity.name}</span>
            </h2>
            <p className="text-sm text-cream/50 mt-1">
              Fill in your event details. Response within 24 hours.
            </p>
          </div>
          <button onClick={onClose} className="text-cream/40 hover:text-gold transition-colors ml-4 mt-1">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Event Date *</label>
              <input
                type="date"
                {...register('event_date')}
                min={new Date().toISOString().split('T')[0]}
                className="form-input"
              />
              {errors.event_date && <p className="text-red-400 text-xs mt-1">{errors.event_date.message}</p>}
            </div>
            <div>
              <label className="form-label">Event Type *</label>
              <select {...register('event_type')} className="form-select">
                <option value="">Select type</option>
                {EVENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              {errors.event_type && <p className="text-red-400 text-xs mt-1">{errors.event_type.message}</p>}
            </div>
          </div>

          <div>
            <label className="form-label">Event Location *</label>
            <input type="text" {...register('event_location')} placeholder="City, Country" className="form-input" />
            {errors.event_location && <p className="text-red-400 text-xs mt-1">{errors.event_location.message}</p>}
          </div>

          <div>
            <label className="form-label">Budget Range</label>
            <select {...register('budget_range')} className="form-select">
              <option value="">Select budget</option>
              {BUDGET_RANGES.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          <div>
            <label className="form-label">Additional Notes</label>
            <textarea
              {...register('notes')}
              rows={3}
              placeholder="Any special requirements or notes..."
              className="form-input resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-outline flex-1 text-sm py-3">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-gold flex-1 text-sm py-3 disabled:opacity-60">
              {loading ? 'Submitting…' : 'Submit Request →'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
