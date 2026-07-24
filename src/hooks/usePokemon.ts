import { useQuery } from '@tanstack/react-query'
import {
  fetchPokemonList,
  fetchPokemon,
  fetchSpecies,
  fetchEvolutionChain,
} from '../api'
import type { Pokemon } from '../types'

export function usePokemonList(limit: number = 151) {
  return useQuery({
    queryKey: ['pokemonList', limit],
    queryFn: () => fetchPokemonList(limit),
  })
}

export function usePokemon(nameOrId: string) {
  return useQuery({
    queryKey: ['pokemon', nameOrId],
    queryFn: () => fetchPokemon(nameOrId),
  })
}

export function useSpecies(nameOrId: string) {
  return useQuery({
    queryKey: ['species', nameOrId],
    queryFn: () => fetchSpecies(nameOrId),
    enabled: !!nameOrId,
  })
}

export function useEvolutionChain(url: string | null) {
  return useQuery({
    queryKey: ['evolution', url],
    queryFn: () => fetchEvolutionChain(url!),
    enabled: !!url,
  })
}

export function useAllPokemon(limit: number = 151) {
  const listQuery = usePokemonList(limit)

  const pokemonQueries = useQuery({
    queryKey: ['allPokemon', limit],
    queryFn: async () => {
      if (!listQuery.data) return []
      const results = await Promise.allSettled(
        listQuery.data.map((p) => fetchPokemon(p.name))
      )
      return results
        .filter((r): r is PromiseFulfilledResult<Pokemon> => r.status === 'fulfilled')
        .map((r) => r.value)
    },
    enabled: !!listQuery.data,
  })

  return {
    pokemon: pokemonQueries.data ?? [],
    isLoading: listQuery.isLoading || pokemonQueries.isLoading,
    isError: listQuery.isError || pokemonQueries.isError,
  }
}
