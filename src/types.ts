export interface Pokemon {
  id: number
  name: string
  types: string[]
  sprite: string
  officialArtwork: string
  height: number
  weight: number
  stats: Stat[]
  abilities: string[]
}

export interface Stat {
  name: string
  value: number
}

export interface Species {
  id: number
  name: string
  evolutionChainUrl: string | null
  flavorText: string
  genus: string
}

export interface EvolutionChain {
  species: { name: string; url: string }
  evolves_to: EvolutionChain[]
}

export interface EvolutionStep {
  from: string
  to: string
}

export type TypeName =
  | 'normal' | 'fire' | 'water' | 'electric' | 'grass'
  | 'ice' | 'fighting' | 'poison' | 'ground' | 'flying'
  | 'psychic' | 'bug' | 'rock' | 'ghost' | 'dragon'
  | 'dark' | 'steel' | 'fairy'

export interface TypeInfo {
  color: string
  gradient: string
  glow: string
}
