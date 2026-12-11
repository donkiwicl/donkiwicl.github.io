import { describe, expect, it } from 'vitest'
import {
  filterRepos,
  filterVideos,
  getActiveAnnouncements,
  getCourseOverview,
  getCourseSummaries,
  getGuideBySlug,
  getMaterials,
} from './catalog.js'

const sampleRepos = [
  {
    id: 1,
    name: 'poo_vivero_bd',
    description: 'Caso JDBC',
    language: 'Java',
    topics: ['jdbc'],
    stargazers_count: 5,
    updated_at: '2026-12-07T00:00:00Z',
    pages_url: 'https://donkiwi.cl/poo_vivero_bd/',
    course: 'dsy1102',
  },
  {
    id: 2,
    name: 'fs2_jwt_frontend',
    description: 'React con JWT',
    language: 'JavaScript',
    topics: ['react'],
    stargazers_count: 1,
    updated_at: '2026-10-29T00:00:00Z',
    pages_url: null,
    course: 'dsy1104',
  },
  {
    id: 3,
    name: 'dsy1104-meta',
    description: 'Taller AWS y Docker',
    language: 'HTML',
    topics: [],
    stargazers_count: 4,
    updated_at: '2026-11-28T00:00:00Z',
    pages_url: 'https://donkiwi.cl/dsy1104-meta/',
    course: 'dsy1104',
  },
]

const sampleVideos = [
  {
    id: 'abc',
    title: 'Vivero JDBC Paso 1',
    description: 'MySQL y Oracle',
    repoName: 'poo_vivero_bd',
    course: 'dsy1102',
  },
  {
    id: 'xyz',
    title: 'Intro del canal',
    description: 'Bienvenida',
    repoName: null,
    course: 'general',
  },
]

describe('catalog helpers', () => {
  it('filtra repos por curso, lenguaje, texto, páginas y ordenamiento', () => {
    expect(filterRepos(sampleRepos, { course: 'dsy1104' }).map((r) => r.name)).toEqual([
      'dsy1104-meta',
      'fs2_jwt_frontend',
    ])
    expect(filterRepos(sampleRepos, { language: 'Java' }).map((r) => r.name)).toEqual([
      'poo_vivero_bd',
    ])
    expect(filterRepos(sampleRepos, { onlyWithPages: true }).map((r) => r.name)).toEqual([
      'poo_vivero_bd',
      'dsy1104-meta',
    ])
    expect(filterRepos(sampleRepos, { query: 'jwt' }).map((r) => r.name)).toEqual([
      'fs2_jwt_frontend',
    ])
    expect(filterRepos(sampleRepos, { sort: 'stars' }).map((r) => r.name)).toEqual([
      'poo_vivero_bd',
      'dsy1104-meta',
      'fs2_jwt_frontend',
    ])
    expect(filterRepos(sampleRepos, { sort: 'name' }).map((r) => r.name)).toEqual([
      'dsy1104-meta',
      'fs2_jwt_frontend',
      'poo_vivero_bd',
    ])
  })

  it('filtra videos por curso y texto', () => {
    expect(filterVideos(sampleVideos, { course: 'dsy1102' })).toHaveLength(1)
    expect(filterVideos(sampleVideos, { query: 'oracle' })[0].id).toBe('abc')
    expect(filterVideos(sampleVideos, { query: 'inexistente' })).toHaveLength(0)
  })

  it('entrega resúmenes de cursos, materiales, guías y avisos vigentes', () => {
    const summaries = getCourseSummaries()
    expect(summaries).toHaveLength(4)
    expect(getCourseOverview('dsy1102')?.course.code).toBe('DSY1102')
    expect(getCourseOverview('desconocido')).toBeNull()
    expect(getMaterials('dsy1104').length).toBeGreaterThan(0)
    expect(getGuideBySlug('guia-react-vitest-playwright')?.sourceFile).toBe('GUIA_INSTALACION.md')
    expect(getGuideBySlug('no-existe')).toBeNull()
    expect(getActiveAnnouncements().length).toBeGreaterThan(0)
  })
})
