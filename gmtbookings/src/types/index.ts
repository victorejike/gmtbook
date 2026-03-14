export type UserRole = 'user' | 'admin'

export interface Profile {
  id: string
  first_name: string
  last_name: string
  email: string
  phone?: string
  avatar_url?: string
  role: UserRole
  created_at: string
  updated_at: string
}

export type CelebrityCategory =
  | 'Actor'
  | 'Musician'
  | 'Athlete'
  | 'Influencer'
  | 'Comedian'
  | 'TV Personality'

export type CelebrityStatus = 'active' | 'pending' | 'inactive'

export interface Celebrity {
  id: string
  name: string
  slug: string
  category: CelebrityCategory
  nationality?: string
  bio?: string
  fee_range: string
  image_url?: string
  services?: string[]
  status: CelebrityStatus
  featured: boolean
  created_by?: string
  created_at: string
  updated_at: string
}

export type BookingStatus = 'pending' | 'confirmed' | 'rejected' | 'cancelled'

export interface Booking {
  id: string
  user_id: string
  celebrity_id: string
  event_type: string
  event_date: string
  event_location: string
  budget_range?: string
  notes?: string
  status: BookingStatus
  admin_notes?: string
  created_at: string
  updated_at: string
  // joined
  celebrity?: Celebrity
  profile?: Profile
}

export interface Enquiry {
  id: string
  name: string
  email: string
  event_type?: string
  celebrity?: string
  message?: string
  status: 'new' | 'read' | 'replied'
  created_at: string
}

export interface AdminStats {
  total_celebrities: number
  total_users: number
  total_bookings: number
  pending_bookings: number
  new_enquiries: number
}
