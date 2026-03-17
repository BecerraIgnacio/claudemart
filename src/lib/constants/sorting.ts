export const SORT_OPTIONS = [
  { value: 'trending', label: 'Trending', description: 'Most votes recently' },
  { value: 'popular', label: 'Most Popular', description: 'Most votes all time' },
  { value: 'newest', label: 'Newest', description: 'Recently published' },
] as const

export type SortOption = typeof SORT_OPTIONS[number]['value']
