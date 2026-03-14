'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase/client'

const schema = z.object({
  first_name: z.string().min(2, 'Min 2 characters'),
  last_name: z.string().min(2, 'Min 2 characters'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  password: z.string().min(8, 'Min 8 characters'),
  confirm: z.string(),
}).refine(d => d.password === d.confirm, { message: 'Passwords do not match', path: ['confirm'] })

type FormData = z.infer<typeof schema>

export default function RegisterPage() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async ({ first_name, last_name, email, phone, password }: FormData) => {
    setLoading(true)
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { first_name, last_name, phone: phone || '' } },
    })
    setLoading(false)
    if (error) { toast.error(error.message); return }
    toast.success('Account created! Welcome to GMTBOOKINGS.')
    router.push('/')
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-5 py-16"
      style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #1a1208 50%, #0A0A0A 100%)' }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link href="/" className="font-display text-3xl font-bold text-gold tracking-[0.2em]">
            GMT<span className="text-cream">BOOKINGS</span>
          </Link>
        </div>

        <div className="bg-dark border border-gold/25 p-10">
          <h1 className="font-display text-3xl font-light text-cream mb-1">Create Account</h1>
          <p className="text-cream/45 text-sm mb-8">Join GMTBOOKINGS and start booking today</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">First Name *</label>
                <input {...register('first_name')} placeholder="First name" className="form-input" />
                {errors.first_name && <p className="text-red-400 text-xs mt-1">{errors.first_name.message}</p>}
              </div>
              <div>
                <label className="form-label">Last Name *</label>
                <input {...register('last_name')} placeholder="Last name" className="form-input" />
                {errors.last_name && <p className="text-red-400 text-xs mt-1">{errors.last_name.message}</p>}
              </div>
            </div>

            <div>
              <label className="form-label">Email Address *</label>
              <input {...register('email')} type="email" placeholder="you@email.com" className="form-input" />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="form-label">Phone Number</label>
              <input {...register('phone')} type="tel" placeholder="+1 XXX XXX XXXX" className="form-input" />
            </div>

            <div>
              <label className="form-label">Password *</label>
              <input {...register('password')} type="password" placeholder="Min. 8 characters" className="form-input" />
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div>
              <label className="form-label">Confirm Password *</label>
              <input {...register('confirm')} type="password" placeholder="Repeat password" className="form-input" />
              {errors.confirm && <p className="text-red-400 text-xs mt-1">{errors.confirm.message}</p>}
            </div>

            <button type="submit" disabled={loading} className="btn-gold w-full py-3.5 disabled:opacity-60">
              {loading ? 'Creating Account…' : 'Create Account →'}
            </button>
          </form>

          <p className="text-center text-sm text-cream/40 mt-6">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-gold hover:text-gold-light transition-colors">Sign in</Link>
          </p>
        </div>

        <p className="text-center text-xs text-cream/25 mt-6">
          <Link href="/" className="hover:text-gold transition-colors">← Back to home</Link>
        </p>
      </div>
    </div>
  )
}
