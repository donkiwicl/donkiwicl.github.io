import reposSnapshot from '../data/generated/repos.json'
import videosSnapshot from '../data/generated/videos.json'
import syncedAnnouncements from '../data/generated/announcements.json'
import { CURATED_ANNOUNCEMENTS } from '../data/announcements.js'
import { INTERNAL_GUIDES, MATERIALS } from '../data/materials.js'
import { COURSES, getCourseById } from './courses.js'
import { getLanguages } from './github.js'

export function getCatalogMeta() {
  return {
    reposSyncedAt: reposSnapshot.syncedAt,
    videosSyncedAt: videosSnapshot.syncedAt,
    channelUrl: videosSnapshot.channelUrl,
    channelName: videosSnapshot.channelName,
  }
}

export function getRepos() {
  return reposSnapshot.repos ?? []
}

export function getVideos() {
  return videosSnapshot.videos ?? []
}

export function getMaterials(courseId = 'all') {
  if (!courseId || courseId === 'all') return MATERIALS
  return MATERIALS.filter((item) => item.course === courseId)
}

export function getGuideBySlug(slug) {
  return INTERNAL_GUIDES.find((guide) => guide.slug === slug) ?? null
}

/**
 * Combina avisos de GitHub Issues (si existen) con los avisos curados,
 * filtrando los vencidos (`expiresAt`) y ordenando por fecha descendente.
 */
export function getActiveAnnouncements(now = new Date()) {
  const combined = [...(syncedAnnouncements.items ?? []), ...CURATED_ANNOUNCEMENTS]
  const today = now.getTime()

  return combined
    .filter((item) => {
      if (!item.expiresAt) return true
      const expiry = new Date(`${item.expiresAt}T23:59:59Z`).getTime()
      return Number.isNaN(expiry) || expiry >= today
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))
}

/** Filtra y ordena repositorios para el buscador global y las páginas de curso. */
export function filterRepos(
  repos,
  { query = '', course = 'all', language = 'Todos', onlyWithPages = false, sort = 'recent' } = {},
) {
  const term = query.trim().toLowerCase()

  const filtered = repos.filter((repo) => {
    if (course !== 'all' && repo.course !== course) return false
    if (language !== 'Todos' && repo.language !== language) return false
    if (onlyWithPages && !repo.pages_url) return false
    if (term) {
      const haystack = `${repo.name} ${repo.description ?? ''} ${repo.language ?? ''} ${(repo.topics ?? []).join(' ')}`.toLowerCase()
      if (!haystack.includes(term)) return false
    }
    return true
  })

  return filtered.toSorted((a, b) => {
    if (sort === 'stars') {
      return b.stargazers_count - a.stargazers_count || new Date(b.updated_at) - new Date(a.updated_at)
    }
    if (sort === 'name') {
      return a.name.localeCompare(b.name, 'es')
    }
    return new Date(b.updated_at) - new Date(a.updated_at) || b.stargazers_count - a.stargazers_count
  })
}

/** Filtra videos por curso y texto libre. */
export function filterVideos(videos, { query = '', course = 'all' } = {}) {
  const term = query.trim().toLowerCase()
  return videos.filter((video) => {
    if (course !== 'all' && video.course !== course) return false
    if (term) {
      const haystack = `${video.title} ${video.description ?? ''} ${video.repoName ?? ''}`.toLowerCase()
      if (!haystack.includes(term)) return false
    }
    return true
  })
}

export function getCourseOverview(courseId) {
  const course = getCourseById(courseId)
  if (!course) return null
  const repos = getRepos().filter((r) => r.course === courseId)
  const materials = getMaterials(courseId)
  const videos = getVideos().filter((v) => v.course === courseId)
  const languages = getLanguages(repos)
  return { course, repos, materials, videos, languages }
}

export function getCourseSummaries() {
  const repos = getRepos()
  const videos = getVideos()
  return COURSES.map((course) => ({
    ...course,
    repoCount: repos.filter((r) => r.course === course.id).length,
    materialCount: MATERIALS.filter((m) => m.course === course.id).length,
    videoCount: videos.filter((v) => v.course === course.id).length,
    pagesCount: repos.filter((r) => r.course === course.id && r.pages_url).length,
  }))
}
