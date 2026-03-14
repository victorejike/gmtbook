import { createClient } from '@/lib/supabase/server'
import CelebritiesManager from './CelebritiesManager'

export default async function AdminCelebritiesPage() {
  const supabase = createClient()
  const { data: celebrities } = await supabase
    .from('celebrities')
    .select('*')
    .order('created_at', { ascending: false })

  return <CelebritiesManager initialCelebrities={celebrities || []} />
}
