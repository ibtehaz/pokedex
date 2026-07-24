import { useState, useMemo } from 'react'
import { AnimatePresence, LayoutGroup } from 'framer-motion'
import { useAllPokemon } from '../hooks/usePokemon'
import { SearchBar } from './SearchBar'
import { TypeFilter } from './TypeFilter'
import { PokemonCard } from './PokemonCard'
import { SkeletonCard } from './SkeletonCard'
import { DetailPanel } from './DetailPanel'
import type { TypeName, Pokemon } from '../types'

export function PokemonGrid() {
  const [search, setSearch] = useState('')
  const [selectedType, setSelectedType] = useState<TypeName | null>(null)
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null)

  const { pokemon, isLoading } = useAllPokemon(151)

  const filtered = useMemo(() => {
    return pokemon.filter((p) => {
      const matchesSearch = !search || p.name.toLowerCase().includes(search.toLowerCase())
        || String(p.id) === search.replace('#', '')
      const matchesType = !selectedType || p.types.includes(selectedType)
      return matchesSearch && matchesType
    })
  }, [pokemon, search, selectedType])

  return (
    <LayoutGroup>
      <div className="min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-40 glass-strong">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <h1 className="text-xl sm:text-2xl font-display font-bold text-txt-primary tracking-wide">
                POKEDEX
              </h1>
              <span className="text-xs font-mono text-txt-muted mt-0.5">
                {filtered.length} pokemon
              </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <SearchBar value={search} onChange={setSearch} />
              </div>
            </div>
            <TypeFilter selected={selectedType} onSelect={setSelectedType} />
          </div>
        </header>

        {/* Grid */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 grid-bg">
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {Array.from({ length: 30 }, (_, i) => (
                <SkeletonCard key={i} index={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <span className="text-6xl">¯\_(ツ)_/¯</span>
              <p className="text-txt-secondary text-sm">
                No pokemon found. Try a different search.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <PokemonCard
                    key={p.id}
                    id={p.id}
                    name={p.name}
                    types={p.types}
                    sprite={p.sprite}
                    index={i}
                    onClick={() => setSelectedPokemon(p)}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </main>

        {/* Detail Panel */}
        <AnimatePresence>
          {selectedPokemon && (
            <DetailPanel
              pokemon={selectedPokemon}
              onClose={() => setSelectedPokemon(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  )
}
