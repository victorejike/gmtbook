'use client'
import Image from 'next/image'
import Link from 'next/link'
import { getCategoryEmoji } from '@/lib/utils'
import type { Celebrity } from '@/types'

interface Props {
  celebrity: Celebrity
  onBook?: (id: string) => void
}

export default function CelebrityCard({ celebrity, onBook }: Props) {
  return (
    <div className="card-dark group overflow-hidden cursor-pointer">
      <Link href={`/celebrities/${celebrity.slug}`}>
        <div className="relative w-full h-72 overflow-hidden bg-dark-3">
          {celebrity.image_url ? (
            <Image
              src={celebrity.image_url}
              alt={celebrity.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-dark-3 to-dark-4">
              <span className="text-6xl opacity-40">{getCategoryEmoji(celebrity.category)}</span>
            </div>
          )}
          {celebrity.featured && (
            <div className="absolute top-3 left-3 bg-gold text-black text-[0.6rem] tracking-[0.2em] uppercase px-2.5 py-1 font-semibold">
              Featured
            </div>
          )}
        </div>
      </Link>

      <div className="p-5">
        <Link href={`/celebrities/${celebrity.slug}`}>
          <h3 className="font-display text-xl font-light text-cream hover:text-gold transition-colors">
            {celebrity.name}
          </h3>
        </Link>
        <p className="text-[0.65rem] tracking-[0.2em] uppercase text-gold mt-1 mb-4">
          {celebrity.category}
        </p>
        <button
          onClick={() => onBook?.(celebrity.id)}
          className="w-full bg-transparent border border-gold/30 text-gold text-xs tracking-widest uppercase py-2.5 hover:bg-gold hover:text-black transition-all duration-300"
        >
          Book Now
        </button>
      </div>
    </div>
  )
}
