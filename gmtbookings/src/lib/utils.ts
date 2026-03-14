import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function getInitials(firstName: string, lastName: string) {
  return `${firstName[0] || ''}${lastName[0] || ''}`.toUpperCase()
}

export function getCategoryEmoji(category: string): string {
  const map: Record<string, string> = {
    Actor: '🎬',
    Musician: '🎤',
    Athlete: '🏆',
    Influencer: '📱',
    Comedian: '😂',
    'TV Personality': '📺',
  }
  return map[category] || '⭐'
}

export const CELEBRITY_CATEGORIES = [
  'Actor',
  'Musician',
  'Athlete',
  'Influencer',
  'Comedian',
  'TV Personality',
] as const

export const EVENT_TYPES = [
  'Corporate Event',
  'Private Party',
  'Brand Campaign',
  'Meet & Greet',
  'Charity Gala',
  'Concert / Performance',
  'Trade Show',
  'Product Launch',
] as const

export const BUDGET_RANGES = [
  '$10,000 – $50,000',
  '$50,000 – $100,000',
  '$100,000 – $250,000',
  '$250,000 – $500,000',
  '$500,000+',
] as const

export const STATUS_COLORS: Record<string, string> = {
  active: 'text-green-400 bg-green-400/10 border-green-400/30',
  pending: 'text-gold border-gold/30 bg-gold/10',
  inactive: 'text-gray-400 bg-gray-400/10 border-gray-400/30',
  confirmed: 'text-green-400 bg-green-400/10 border-green-400/30',
  rejected: 'text-red-400 bg-red-400/10 border-red-400/30',
  cancelled: 'text-gray-400 bg-gray-400/10 border-gray-400/30',
  new: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
  read: 'text-gold border-gold/30 bg-gold/10',
  replied: 'text-green-400 bg-green-400/10 border-green-400/30',
}
