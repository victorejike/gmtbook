import { createClient } from '@/lib/supabase/server'
import { formatDate, getInitials } from '@/lib/utils'

export default async function AdminUsersPage() {
  const supabase = createClient()
  const { data: users } = await supabase
    .from('profiles')
    .select('*')
    .neq('role', 'admin')
    .order('created_at', { ascending: false })

  return (
    <div className="p-10">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-light text-cream">
          Registered <span className="text-gold">Users</span>
        </h1>
        <p className="text-cream/40 text-sm mt-1">{users?.length ?? 0} users registered</p>
      </div>

      <div className="bg-dark border border-gold/15 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gold/15">
                {['User', 'Email', 'Phone', 'Joined', 'Role'].map(h => (
                  <th key={h} className="text-left text-[0.65rem] tracking-[0.2em] uppercase text-gold px-6 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users?.map(u => (
                <tr key={u.id} className="border-b border-gold/5 hover:bg-gold/2">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 border border-gold/35 flex items-center justify-center text-gold text-xs font-bold font-display flex-shrink-0">
                        {getInitials(u.first_name, u.last_name)}
                      </div>
                      <span className="text-sm text-cream">{u.first_name} {u.last_name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-cream/50">{u.email}</td>
                  <td className="px-6 py-4 text-sm text-cream/50">{u.phone || '—'}</td>
                  <td className="px-6 py-4 text-sm text-cream/50">{formatDate(u.created_at)}</td>
                  <td className="px-6 py-4">
                    <span className="status-badge text-gold border-gold/30 bg-gold/10">{u.role}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {(!users || users.length === 0) && (
            <p className="text-center text-cream/30 py-12 text-sm">No users registered yet.</p>
          )}
        </div>
      </div>
    </div>
  )
}
