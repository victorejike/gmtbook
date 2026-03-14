'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase/client'
import { EVENT_TYPES } from '@/lib/utils'

interface FormData {
  name: string; email: string; event_type: string; celebrity: string; message: string
}

export default function ContactForm() {
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>()
  const supabase = createClient()

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    const { error } = await supabase.from('enquiries').insert(data)
    setLoading(false)
    if (error) { toast.error('Failed to send. Please try again.'); return }
    toast.success("Enquiry sent! We'll get back to you within 24 hours.")
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">Your Name *</label>
          <input {...register('name', { required: true })} placeholder="Full name" className="form-input" />
          {errors.name && <p className="text-red-400 text-xs mt-1">Required</p>}
        </div>
        <div>
          <label className="form-label">Email Address *</label>
          <input {...register('email', { required: true })} type="email" placeholder="you@email.com" className="form-input" />
          {errors.email && <p className="text-red-400 text-xs mt-1">Required</p>}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">Event Type</label>
          <select {...register('event_type')} className="form-select">
            <option value="">Select type</option>
            {EVENT_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="form-label">Celebrity Request</label>
          <input {...register('celebrity')} placeholder="Celebrity name or type" className="form-input" />
        </div>
      </div>
      <div>
        <label className="form-label">Message</label>
        <textarea {...register('message')} rows={4} placeholder="Tell us about your event..." className="form-input resize-none" />
      </div>
      <button type="submit" disabled={loading} className="btn-gold w-full disabled:opacity-60">
        {loading ? 'Sending…' : 'Send Enquiry →'}
      </button>
    </form>
  )
}
