import type { Project } from '@/types/project'

/** Pinned first (by pin order), then featured, then WIP before live, then newest. */
export function sortProjects(list: Project[]): Project[] {
  return [...list].sort((a, b) => {
    const pa = a.pinned ?? Infinity
    const pb = b.pinned ?? Infinity
    if (pa !== pb) return pa - pb
    if (a.featured !== b.featured)
      return Number(b.featured) - Number(a.featured)
    if (a.status !== b.status) return a.status === 'wip' ? -1 : 1
    return b.year - a.year
  })
}
