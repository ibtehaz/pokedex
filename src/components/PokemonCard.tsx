import { motion } from 'framer-motion'
import { TYPE_COLORS } from '../constants'
import type { TypeName } from '../types'
import { TypeBadge } from './StatBar'

interface PokemonCardProps {
  id: number
  name: string
  types: string[]
  sprite: string
  index: number
  onClick: () => void
}

export function PokemonCard({ id, name, types, sprite, index, onClick }: PokemonCardProps) {
  const primaryType = (types[0] ?? 'normal') as TypeName
  const typeInfo = TYPE_COLORS[primaryType]

  return (
    <motion.button
      layoutId={`pokemon-${id}`}
      onClick={onClick}
      className="group relative glass rounded-2xl p-4 flex flex-col items-center gap-2
                 cursor-pointer transition-colors duration-200 hover:bg-surface-hover
                 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay: index * 0.03,
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Type glow effect */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                   transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 30%, ${typeInfo.glow}, transparent 70%)`,
        }}
      />

      {/* Pokedex number */}
      <span className="absolute top-2.5 right-3 text-[10px] font-mono text-txt-muted">
        #{String(id).padStart(3, '0')}
      </span>

      {/* Sprite */}
      <div className="relative z-10 w-20 h-20 flex items-center justify-center">
        <img
          src={sprite}
          alt={name}
          className="w-20 h-20 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)]
                     group-hover:drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]
                     transition-all duration-300"
          loading="lazy"
        />
      </div>

      {/* Name */}
      <span className="relative z-10 text-sm font-medium text-txt-primary capitalize">
        {name}
      </span>

      {/* Types */}
      <div className="relative z-10 flex gap-1">
        {types.map((type) => (
          <TypeBadge key={type} type={type as TypeName} />
        ))}
      </div>
    </motion.button>
  )
}
