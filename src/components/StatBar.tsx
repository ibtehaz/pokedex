import { motion } from 'framer-motion'
import { TYPE_COLORS } from '../constants'
import type { TypeName } from '../types'

interface StatBarProps {
  name: string
  value: number
  color: string
  delay?: number
}

export function StatBar({ name, value, color, delay = 0 }: StatBarProps) {
  const percentage = Math.min((value / 255) * 100, 100)

  return (
    <div className="flex items-center gap-3">
      <span className="w-14 text-right text-xs font-mono text-txt-secondary uppercase">
        {name}
      </span>
      <span className="w-8 text-right text-xs font-mono text-txt-primary font-medium">
        {value}
      </span>
      <div className="flex-1 h-2 rounded-full bg-white/[0.06] overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{
            duration: 0.8,
            delay,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      </div>
    </div>
  )
}

interface TypeBadgeProps {
  type: TypeName
  size?: 'sm' | 'md'
}

export function TypeBadge({ type, size = 'sm' }: TypeBadgeProps) {
  const info = TYPE_COLORS[type]
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium capitalize ${sizeClasses}`}
      style={{
        background: info.gradient,
        color: type === 'electric' || type === 'fairy' || type === 'steel' ? '#1a1a2e' : 'white',
      }}
    >
      {type}
    </span>
  )
}
