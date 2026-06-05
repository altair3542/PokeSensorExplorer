/**
 * extraer el id numerico de una url de la pokeAPI
 * ej: 25
 */

export function extractId(url) {
  const segments = url.split('/').filter(Boolean)
  return parseInt(segments[segments.length - 1], 10)
}

export function getOfficialArtwork(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function formatPokedexNumber(id) {
  return '#' + String(id).padStart(3, '0');
}

export const TYPE_COLORS = {
  normal:   { bg: '#9ca3af', text: '#ffffff' },
  fire:     { bg: '#ef4444', text: '#ffffff' },
  water:    { bg: '#3b82f6', text: '#ffffff' },
  electric: { bg: '#facc15', text: '#111827' },
  grass:    { bg: '#22c55e', text: '#ffffff' },
  ice:      { bg: '#22d3ee', text: '#111827' },
  fighting: { bg: '#c2410c', text: '#ffffff' },
  poison:   { bg: '#9333ea', text: '#ffffff' },
  ground:   { bg: '#92400e', text: '#ffffff' },
  flying:   { bg: '#38bdf8', text: '#ffffff' },
  psychic:  { bg: '#ec4899', text: '#ffffff' },
  bug:      { bg: '#84cc16', text: '#ffffff' },
  rock:     { bg: '#78716c', text: '#ffffff' },
  ghost:    { bg: '#4338ca', text: '#ffffff' },
  dragon:   { bg: '#7c3aed', text: '#ffffff' },
  dark:     { bg: '#1f2937', text: '#f9fafb' },
  steel:    { bg: '#94a3b8', text: '#ffffff' },
  fairy:    { bg: '#f9a8d4', text: '#111827' },
};

export const STAT_LABELS = {
  hp:                'HP',
  attack:            'ATK',
  defense:           'DEF',
  'special-attack':  'SATK',
  'special-defense': 'SDEF',
  speed:             'SPD',
};

export const STAT_COLORS = {
  hp:                '#ef4444',
  attack:            '#f97316',
  defense:           '#eab308',
  'special-attack':  '#8b5cf6',
  'special-defense': '#06b6d4',
  speed:             '#22c55e',
};


