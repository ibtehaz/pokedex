import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { TYPE_COLORS, STAT_NAMES, STAT_COLORS } from '../constants'
import type { TypeName, Pokemon } from '../types'
import { StatBar, TypeBadge } from './StatBar'
import { EvolutionChain } from './EvolutionChain'
import { usePokemon } from '../hooks/usePokemon'

interface DetailPanelProps {
  pokemon: Pokemon
  onClose: () => void
}

export function DetailPanel({ pokemon, onClose }: DetailPanelProps) {
  const [viewingPokemon, setViewingPokemon] = useState(pokemon)
  const { data: freshPokemon } = usePokemon(viewingPokemon.name)

  useEffect(() => {
    if (freshPokemon) setViewingPokemon(freshPokemon)
  }, [freshPokemon])

  useEffect(() => {
    setViewingPokemon(pokemon)
  }, [pokemon])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const p = viewingPokemon
  const primary = (p.types[0] ?? 'normal') as TypeName
  const primaryInfo = TYPE_COLORS[primary]

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        className="fixed top-0 right-0 z-50 h-full w-full sm:w-[440px] overflow-y-auto
                   bg-[#0c0c14] border-l border-white/[0.06]"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      >
        {/* Hero section with type gradient */}
        <div
          className="relative overflow-hidden"
          style={{
            background: `linear-gradient(180deg, ${primaryInfo.color}22 0%, transparent 100%)`,
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full glass
                       flex items-center justify-center text-txt-secondary
                       hover:text-txt-primary hover:bg-white/10 transition-all"
          >
            <X size={16} />
          </button>

          {/* Pokemon ID */}
          <div className="px-6 pt-6">
            <span className="font-mono text-sm" style={{ color: primaryInfo.color }}>
              #{String(p.id).padStart(3, '0')}
            </span>
          </div>

          {/* Artwork */}
          <motion.div
            layoutId={`pokemon-${p.id}`}
            className="relative flex justify-center py-4"
          >
            <img
              src={p.officialArtwork}
              alt={p.name}
              className="w-48 h-48 object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
            />
          </motion.div>

          {/* Name */}
          <motion.div
            className="text-center pb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <h2 className="text-3xl font-display font-bold text-txt-primary capitalize tracking-wide">
              {p.name}
            </h2>
          </motion.div>
        </div>

        {/* Content */}
        <div className="px-6 py-6 space-y-6">
          {/* Types */}
          <motion.div
            className="flex justify-center gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {p.types.map((type) => (
              <TypeBadge key={type} type={type as TypeName} size="md" />
            ))}
          </motion.div>

          {/* Physical stats */}
          <motion.div
            className="grid grid-cols-2 gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <div className="glass rounded-xl p-3 text-center">
              <span className="block text-[10px] text-txt-muted uppercase tracking-wider mb-1">
                Height
              </span>
              <span className="font-mono text-lg text-txt-primary">{p.height}m</span>
            </div>
            <div className="glass rounded-xl p-3 text-center">
              <span className="block text-[10px] text-txt-muted uppercase tracking-wider mb-1">
                Weight
              </span>
              <span className="font-mono text-lg text-txt-primary">{p.weight}kg</span>
            </div>
          </motion.div>

          {/* Abilities */}
          <motion.div
            className="glass rounded-xl p-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xs font-medium text-txt-muted uppercase tracking-wider mb-2">
              Abilities
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {p.abilities.map((ability) => (
                <span
                  key={ability}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.04] text-xs text-txt-secondary capitalize"
                >
                  {ability.replace('-', ' ')}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Base Stats */}
          <motion.div
            className="glass rounded-xl p-4 space-y-2.5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <h3 className="text-xs font-medium text-txt-muted uppercase tracking-wider mb-3">
              Base Stats
            </h3>
            {p.stats.map((stat, i) => (
              <StatBar
                key={stat.name}
                name={STAT_NAMES[stat.name] ?? stat.name}
                value={stat.value}
                color={STAT_COLORS[stat.name] ?? '#888'}
                delay={0.4 + i * 0.08}
              />
            ))}
          </motion.div>

          {/* Evolution Chain */}
          <motion.div
            className="glass rounded-xl p-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-xs font-medium text-txt-muted uppercase tracking-wider mb-3 text-center">
              Evolution Chain
            </h3>
            <EvolutionChain
              pokemonId={p.id}
              onPokemonSelect={(name) => {
                const newPokemon = {
                  ...p,
                  name,
                }
                setViewingPokemon(newPokemon)
              }}
            />
          </motion.div>

          {/* Bottom spacer */}
          <div className="h-6" />
        </div>
      </motion.div>
    </>
  )
}
