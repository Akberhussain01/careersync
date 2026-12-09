import { cn } from '../lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'grid size-8 shrink-0 place-items-center rounded-lg bg-linear-to-br from-indigo-500 to-violet-500 shadow-sm',
        className,
      )}
    >
      <svg viewBox="0 0 64 64" className="size-5" fill="none">
        <circle cx="32" cy="32" r="13" stroke="#fff" strokeWidth="6" />
        <circle cx="32" cy="32" r="3.5" fill="#fff" />
        <path
          d="M32 9v7M32 48v7M9 32h7M48 32h7"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <LogoMark className={markClassName} />
      <span className="text-[17px] font-bold tracking-tight text-ink">
        Career<span className="text-indigo-500">Sync</span>
      </span>
    </div>
  )
}
