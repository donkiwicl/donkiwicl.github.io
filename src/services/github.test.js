import { describe, expect, it } from 'vitest'
import { repos } from '../test/mocks.js'
import { getLanguages, prepareRepos } from './github.js'

describe('github helpers', () => {
  it('quita los forks y ordena por estrellas y fecha de actualización', () => {
    const sample = [
      ...repos,
      {
        id: 4,
        name: 'empate_mas_reciente',
        description: 'Mismas estrellas pero más reciente',
        language: 'Java',
        stargazers_count: 3,
        updated_at: '2026-10-01T00:00:00Z',
        fork: false,
        html_url: 'https://github.com/donkiwicl/empate_mas_reciente',
      },
    ]
    const result = prepareRepos(sample)
    expect(result.map((r) => r.name)).toEqual([
      'fs2_tareafonda',
      'empate_mas_reciente',
      'poo_tareafonda',
    ])
  })

  it('lista lenguajes únicos ordenados', () => {
    expect(getLanguages(repos)).toEqual(['Java', 'JavaScript', 'Python'])
  })
})
