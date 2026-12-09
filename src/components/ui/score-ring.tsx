import { useEffect, useState } from 'react'
import { cn } from '../../lib/utils'

interface ScoreRingProps {
  score: number
  size?: number
  className?: string
  label?: string
}

function scoreColor(score: number) {
  if (score >= 70) return '#10b981'
  if (score >= 45) return '#f59e0b'
  return '#f43f5e'
}

export function ScoreRing({ score, size = 132, className, label = 'match' }: ScoreRingProps) {
  const [animated, setAnimated] = useState(0)
  const stroke = 10
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const color = scoreColor(score)

  useEffect(() => {
    const t = window.setTimeout(() => setAnimated(score), 80)
    return () => window.clearTimeout(t)
  }, [score])

  return (
    <div className={cn('relative shrink-0', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--surface-2)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - animated / 100)}
          style={{ transition: 'stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <p className="text-3xl font-semibold tracking-tight text-ink tnum">{score}</p>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted">{label}</p>
        </div>
      </div>
    </div>
  )
}
