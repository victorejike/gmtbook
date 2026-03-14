import { createClient } from '@/lib/supabase/server'
import { formatDate } from '@/lib/utils'
import StatusBadge from '@/components/ui/StatusBadge'

export default async function AdminEnquiriesPage() {
  const supabase = createClient()
  const { data: enquiries } = await supabase
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-10">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-light text-cream">
          Contact <span className="text-gold">Enquiries</span>
        </h1>
        <p className="text-cream/40 text-sm mt-1">{enquiries?.length ?? 0} enquiries total</p>
      </div>

      <div className="space-y-4">
        {enquiries?.map(e => (
          <div key={e.id} className="bg-dark border border-gold/15 p-6 hover:border-gold/30 transition-colors">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold font-bold text-sm font-display flex-shrink-0">
                  {e.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-cream font-medium">{e.name}</p>
                  <p className="text-cream/50 text-sm">{e.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-cream/40">
                <span>{formatDate(e.created_at)}</span>
                <StatusBadge status={e.status} />
              </div>
            </div>
            {(e.event_type || e.celebrity) && (
              <div className="flex gap-6 mt-4 ml-14">
                {e.event_type && <span className="text-xs text-gold/70 tracking-wider">Event: {e.event_type}</span>}
                {e.celebrity && <span className="text-xs text-gold/70 tracking-wider">Celebrity: {e.celebrity}</span>}
              </div>
            )}
            {e.message && (
              <p className="text-cream/55 text-sm leading-relaxed mt-3 ml-14 max-w-2xl">{e.message}</p>
            )}
          </div>
        ))}
        {(!enquiries || enquiries.length === 0) && (
          <div className="text-center py-16 text-cream/30">No enquiries yet.</div>
        )}
      </div>
    </div>
  )
}
