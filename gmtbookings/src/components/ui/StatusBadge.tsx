import { cn, STATUS_COLORS } from '@/lib/utils'

interface Props {
  status: string
  className?: string
}

export default function StatusBadge({ status, className }: Props) {
  return (
    <span className={cn('status-badge', STATUS_COLORS[status] || 'text-cream/40 border-cream/20 bg-cream/5', className)}>
      {status}
    </span>
  )
}
