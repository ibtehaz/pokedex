import { TYPE_COLORS, TYPE_LIST } from '../constants'
import type { TypeName } from '../types'

interface TypeFilterProps {
  selected: TypeName | null
  onSelect: (type: TypeName | null) => void
}

export function TypeFilter({ selected, onSelect }: TypeFilterProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <button
        onClick={() => onSelect(null)}
        className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
          selected === null
            ? 'bg-white/20 text-white'
            : 'bg-white/[0.04] text-txt-secondary hover:bg-white/[0.08] hover:text-txt-primary'
        }`}
      >
        All
      </button>
      {TYPE_LIST.map((type) => {
        const info = TYPE_COLORS[type]
        const isActive = selected === type
        return (
          <button
            key={type}
            onClick={() => onSelect(isActive ? null : type)}
            className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-all duration-200 ${
              isActive ? 'text-white' : 'text-txt-secondary hover:text-txt-primary'
            }`}
            style={{
              background: isActive ? info.gradient : 'rgba(255,255,255,0.04)',
              boxShadow: isActive ? `0 0 12px ${info.glow}` : 'none',
            }}
          >
            {type}
          </button>
        )
      })}
    </div>
  )
}
