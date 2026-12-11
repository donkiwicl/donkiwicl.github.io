// Datos y utilidades relacionadas con la presencia de DonKiwi en GitHub, YouTube y donkiwi.cl.
export const SITE_DOMAIN = 'donkiwi.cl'
export const SITE_URL = 'https://donkiwi.cl'
export const GITHUB_USER = 'donkiwicl'
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USER}`
export const GITHUB_AVATAR_URL = `https://avatars.githubusercontent.com/${GITHUB_USER}`
export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@DonKiwiKawaii'
export const YOUTUBE_CHANNEL_NAME = 'DonKiwiKawaii'
export const INSTAGRAM_URL = 'https://instagram.com/donkiwikawaii'
export const INSTAGRAM_HANDLE = 'donkiwikawaii'

/** Quita forks y ordena por estrellas (desc) y luego por fecha de actualización. */
export function prepareRepos(repos) {
  return repos
    .filter((repo) => !repo.fork)
    .toSorted(
      (a, b) =>
        b.stargazers_count - a.stargazers_count ||
        new Date(b.updated_at) - new Date(a.updated_at),
    )
}

/** Lista de lenguajes únicos presentes en los repositorios, en orden alfabético. */
export function getLanguages(repos) {
  return [...new Set(repos.map((repo) => repo.language).filter(Boolean))].sort()
}
