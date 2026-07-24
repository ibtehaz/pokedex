import type { TypeName, TypeInfo } from './types'

export const TYPE_COLORS: Record<TypeName, TypeInfo> = {
  normal:   { color: '#A8A77A', gradient: 'linear-gradient(135deg, #A8A77A, #C6C6A7)', glow: 'rgba(168, 167, 122, 0.4)' },
  fire:     { color: '#EE8130', gradient: 'linear-gradient(135deg, #EE8130, #F5AC78)', glow: 'rgba(238, 129, 48, 0.4)' },
  water:    { color: '#6390F0', gradient: 'linear-gradient(135deg, #6390F0, #9DB7F5)', glow: 'rgba(99, 144, 240, 0.4)' },
  electric: { color: '#F7D02C', gradient: 'linear-gradient(135deg, #F7D02C, #F9CF58)', glow: 'rgba(247, 208, 44, 0.4)' },
  grass:    { color: '#7AC74C', gradient: 'linear-gradient(135deg, #7AC74C, #A7DB8D)', glow: 'rgba(122, 199, 76, 0.4)' },
  ice:      { color: '#96D9D6', gradient: 'linear-gradient(135deg, #96D9D6, #BCE6E6)', glow: 'rgba(150, 217, 214, 0.4)' },
  fighting: { color: '#C22E28', gradient: 'linear-gradient(135deg, #C22E28, #D67873)', glow: 'rgba(194, 46, 40, 0.4)' },
  poison:   { color: '#A33EA1', gradient: 'linear-gradient(135deg, #A33EA1, #C183C1)', glow: 'rgba(163, 62, 161, 0.4)' },
  ground:   { color: '#E2BF65', gradient: 'linear-gradient(135deg, #E2BF65, #EBD69D)', glow: 'rgba(226, 191, 101, 0.4)' },
  flying:   { color: '#A98FF3', gradient: 'linear-gradient(135deg, #A98FF3, #C4B5FD)', glow: 'rgba(169, 143, 243, 0.4)' },
  psychic:  { color: '#F95587', gradient: 'linear-gradient(135deg, #F95587, #FA92B2)', glow: 'rgba(249, 85, 135, 0.4)' },
  bug:      { color: '#A6B91A', gradient: 'linear-gradient(135deg, #A6B91A, #C6E07A)', glow: 'rgba(166, 185, 26, 0.4)' },
  rock:     { color: '#B6A136', gradient: 'linear-gradient(135deg, #B6A136, #D1C17A)', glow: 'rgba(182, 161, 54, 0.4)' },
  ghost:    { color: '#735797', gradient: 'linear-gradient(135deg, #735797, #A292C3)', glow: 'rgba(115, 87, 151, 0.4)' },
  dragon:   { color: '#6F35FC', gradient: 'linear-gradient(135deg, #6F35FC, #A27DFA)', glow: 'rgba(111, 53, 252, 0.4)' },
  dark:     { color: '#705746', gradient: 'linear-gradient(135deg, #705746, #A29288)', glow: 'rgba(112, 87, 70, 0.4)' },
  steel:    { color: '#B7B7CE', gradient: 'linear-gradient(135deg, #B7B7CE, #D1D1E0)', glow: 'rgba(183, 183, 206, 0.4)' },
  fairy:    { color: '#D685AD', gradient: 'linear-gradient(135deg, #D685AD, #F4BDC9)', glow: 'rgba(214, 133, 173, 0.4)' },
}

export const TYPE_LIST: TypeName[] = [
  'normal', 'fire', 'water', 'electric', 'grass',
  'ice', 'fighting', 'poison', 'ground', 'flying',
  'psychic', 'bug', 'rock', 'ghost', 'dragon',
  'dark', 'steel', 'fairy',
]

export const STAT_NAMES: Record<string, string> = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SP.ATK',
  'special-defense': 'SP.DEF',
  speed: 'SPD',
}

export const STAT_COLORS: Record<string, string> = {
  hp: '#FF5959',
  attack: '#F5AC78',
  defense: '#FAE078',
  'special-attack': '#9DB7F5',
  'special-defense': '#A7DB8D',
  speed: '#FA92B2',
}

export const MAX_STAT_VALUE = 255
