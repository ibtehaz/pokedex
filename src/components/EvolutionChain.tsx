import { useEvolutionChain, useSpecies, usePokemon } from '../hooks/usePokemon'

interface EvolutionChainProps {
  pokemonId: number
  onPokemonSelect: (name: string) => void
}

export function EvolutionChain({ pokemonId, onPokemonSelect }: EvolutionChainProps) {
  const { data: species } = useSpecies(String(pokemonId))
  const { data: steps } = useEvolutionChain(species?.evolutionChainUrl ?? null)

  if (!steps || steps.length === 0) {
    return (
      <div className="text-center py-4">
        <p className="text-txt-muted text-xs">No evolutions</p>
      </div>
    )
  }

  const uniqueNames = getUniqueEvolutionPath(steps)

  return (
    <div className="flex items-center justify-center gap-2 flex-wrap py-2">
      {uniqueNames.map((name, i) => (
        <div key={name} className="flex items-center gap-2">
          {i > 0 && (
            <span className="text-txt-muted text-lg">→</span>
          )}
          <EvolutionNode
            name={name}
            isActive={false}
            onClick={() => onPokemonSelect(name)}
          />
        </div>
      ))}
    </div>
  )
}

function getUniqueEvolutionPath(steps: { from: string; to: string }[]): string[] {
  const names: string[] = []
  if (steps.length > 0 && steps[0]) {
    names.push(steps[0].from)
  }
  for (const step of steps) {
    if (!names.includes(step.to)) {
      names.push(step.to)
    }
  }
  return names
}

interface EvolutionNodeProps {
  name: string
  isActive: boolean
  onClick: () => void
}

function EvolutionNode({ name, onClick }: EvolutionNodeProps) {
  const { data: pokemon, isLoading } = usePokemon(name)

  if (isLoading || !pokemon) {
    return (
      <div className="w-14 h-14 rounded-full bg-white/[0.04] animate-pulse" />
    )
  }

  return (
    <button
      onClick={onClick}
      className="relative flex flex-col items-center gap-1 group cursor-pointer"
    >
      <div
        className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white/10
                   group-hover:border-white/25 transition-all duration-200"
        style={{
          background: 'rgba(255,255,255,0.03)',
        }}
      >
        <img
          src={pokemon.sprite}
          alt={pokemon.name}
          className="w-full h-full object-contain scale-125"
          loading="lazy"
        />
      </div>
      <span className="text-[10px] text-txt-secondary capitalize group-hover:text-txt-primary transition-colors">
        {name}
      </span>
    </button>
  )
}
