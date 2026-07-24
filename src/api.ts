import type { Pokemon, Species, EvolutionChain, EvolutionStep } from './types'

const BASE_URL = 'https://pokeapi.co/api/v2'

export async function fetchPokemonList(limit: number = 151): Promise<{ name: string; url: string }[]> {
  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}`)
  if (!res.ok) throw new Error('Failed to fetch pokemon list')
  const data = await res.json()
  return data.results
}

export async function fetchPokemon(nameOrId: string): Promise<Pokemon> {
  const res = await fetch(`${BASE_URL}/pokemon/${nameOrId}`)
  if (!res.ok) throw new Error(`Pokemon not found: ${nameOrId}`)
  const data = await res.json()

  return {
    id: data.id,
    name: data.name,
    types: data.types.map((t: { type: { name: string } }) => t.type.name),
    sprite: data.sprites.front_default,
    officialArtwork: data.sprites.other['official-artwork'].front_default,
    height: data.height / 10,
    weight: data.weight / 10,
    stats: data.stats.map((s: { stat: { name: string }; base_stat: number }) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
    abilities: data.abilities
      .filter((a: { is_hidden: boolean }) => !a.is_hidden)
      .map((a: { ability: { name: string } }) => a.ability.name),
  }
}

export async function fetchSpecies(nameOrId: string): Promise<Species> {
  const res = await fetch(`${BASE_URL}/pokemon-species/${nameOrId}`)
  if (!res.ok) throw new Error(`Species not found: ${nameOrId}`)
  const data = await res.json()

  const flavorEntry = data.flavor_text_entries?.find(
    (e: { language: { name: string } }) => e.language.name === 'en'
  )

  const genusEntry = data.genera?.find(
    (g: { language: { name: string } }) => g.language.name === 'en'
  )

  return {
    id: data.id,
    name: data.name,
    evolutionChainUrl: data.evolution_chain?.url ?? null,
    flavorText: flavorEntry?.flavor_text?.replace(/[\n\f]/g, ' ') ?? '',
    genus: genusEntry?.genus ?? '',
  }
}

export async function fetchEvolutionChain(url: string): Promise<EvolutionStep[]> {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch evolution chain')
  const data = await res.json()
  const steps: EvolutionStep[] = []
  traverseChain(data.chain, steps)
  return steps
}

function traverseChain(chain: EvolutionChain, steps: EvolutionStep[]): void {
  for (const evolution of chain.evolves_to) {
    steps.push({
      from: chain.species.name,
      to: evolution.species.name,
    })
    traverseChain(evolution, steps)
  }
}

export function getPokemonIdFromUrl(url: string): number {
  const parts = url.split('/')
  return parseInt(parts[parts.length - 2] ?? '0', 10)
}

export function formatPokemonId(id: number): string {
  return `#${String(id).padStart(3, '0')}`
}

export function getSpriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
}

export function getOfficialArtwork(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}
