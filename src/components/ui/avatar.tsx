import { cn, initials } from '../../lib/utils'

const GRADIENTS = [
  ['#6366f1', '#8b5cf6'],
  ['#0ea5e9', '#6366f1'],
  ['#10b981', '#0ea5e9'],
  ['#f59e0b', '#f43f5e'],
  ['#8b5cf6', '#ec4899'],
  ['#14b8a6', '#10b981'],
  ['#f43f5e', '#8b5cf6'],
  ['#6366f1', '#14b8a6'],
]

function hash(name: string) {
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) | 0
  return Math.abs(h)
}

interface AvatarProps {
  name: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  square?: boolean
  className?: string
}

const SIZES = {
  xs: 'size-6 text-[10px]',
  sm: 'size-8 text-xs',
  md: 'size-9 text-xs',
  lg: 'size-11 text-sm',
}

export function Avatar({ name, size = 'md', square = false, className }: AvatarProps) {
  const [a, b] = GRADIENTS[hash(name) % GRADIENTS.length]
  return (
    <div
      className={cn(
        'grid shrink-0 select-none place-items-center font-semibold text-white',
        square ? 'rounded-lg' : 'rounded-full',
        SIZES[size],
        className,
      )}
      style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
      aria-hidden
    >
      {initials(name) || '·'}
    </div>
  )
}
