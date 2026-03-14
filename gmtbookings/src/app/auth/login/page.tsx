'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase/client'

interface FormData { email: string; password: string }

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get('redirect') || '/'
  const supabase = createClient()

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>()

  const onSubmit = async ({ email, password }: FormData) => {
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) { toast.error(error.message); return }
    toast.success('Welcome back!')
    router.push(redirect)
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-5"
      style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #1a1208 50%, #0A0A0A 100%)' }}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="font-display text-3xl font-bold text-gold tracking-[0.2em]">
            GMT<span className="text-cream">BOOKINGS</span>
          </Link>
        </div>

        <div className="bg-dark border border-gold/25 p-10">
          <h1 className="font-display text-3xl font-light text-cream mb-1">Welcome Back</h1>
          <p className="text-cream/45 text-sm mb-8">Sign in to your GMTBOOKINGS account</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="form-label">Email Address</label>
              <input
                {...register('email', { required: 'Required', pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' } })}
                type="email"
                placeholder="you@email.com"
                className="form-input"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="form-label">Password</label>
              <input
                {...register('password', { required: 'Required' })}
                type="password"
                placeholder="Your password"
                className="form-input"
              />
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={loading} className="btn-gold w-full py-3.5 disabled:opacity-60">
              {loading ? 'Signing In…' : 'Sign In →'}
            </button>
          </form>

          <p className="text-center text-sm text-cream/40 mt-6">
            Don't have an account?{' '}
            <Link href="/auth/register" className="text-gold hover:text-gold-light transition-colors">
              Create one free
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-cream/25 mt-6">
          <Link href="/" className="hover:text-gold transition-colors">← Back to home</Link>
        </p>
      </div>
    </div>
  )
}
