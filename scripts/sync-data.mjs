/**
 * Sincronizador de datos estáticos para donkiwi.cl.
 *
 * Se ejecuta en local (`npm run sync`) y automáticamente en GitHub Actions
 * (en cada push y de forma programada). Consulta:
 *  1. API de GitHub (repos públicos de donkiwicl, usando GITHUB_TOKEN si está disponible).
 *  2. Feed RSS oficial de YouTube (@DonKiwiKawaii, sin requerir API key).
 *  3. Issues abiertas con etiqueta "aviso" en donkiwicl.github.io (opcional).
 *
 * Guarda snapshots JSON en src/data/generated/ para que la web cargue al instante
 * sin golpear el límite de 60 req/hora por IP de GitHub (crítico en laboratorios).
 */
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { classifyRepo, classifyVideo } from '../src/services/courses.js'

const GITHUB_USER = 'donkiwicl'
const SITE_REPO = 'donkiwicl.github.io'
const SITE_ORIGIN = 'https://donkiwi.cl'
const YOUTUBE_CHANNEL_ID = 'UCKFiRHNEGYdAjbc5hAiOUBg'
const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@DonKiwiKawaii'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT_DIR = path.resolve(__dirname, '../src/data/generated')

function githubHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'donkiwi-cl-sync',
  }
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }
  return headers
}

async function fetchAllRepos() {
  const repos = []
  let page = 1

  while (true) {
    const url = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100&page=${page}`
    const res = await fetch(url, { headers: githubHeaders() })
    if (!res.ok) {
      throw new Error(`GitHub API respondió ${res.status} al listar repositorios`)
    }
    const batch = await res.json()
    if (!Array.isArray(batch) || batch.length === 0) break
    repos.push(...batch)
    if (batch.length < 100) break
    page += 1
  }

  return repos
    .filter((repo) => !repo.fork && !repo.archived)
    .map((repo) => {
      const isRootSite = repo.name.toLowerCase() === `${GITHUB_USER}.github.io`
      const pagesUrl = repo.has_pages
        ? isRootSite
          ? `${SITE_ORIGIN}/`
          : `${SITE_ORIGIN}/${repo.name}/`
        : repo.homepage && /^https?:\/\//i.test(repo.homepage)
          ? repo.homepage
          : null

      return {
        id: repo.id,
        name: repo.name,
        description: repo.description,
        language: repo.language,
        topics: repo.topics ?? [],
        stargazers_count: repo.stargazers_count,
        updated_at: repo.updated_at,
        html_url: repo.html_url,
        has_pages: Boolean(repo.has_pages && !isRootSite),
        pages_url: isRootSite ? null : pagesUrl,
        course: classifyRepo(repo),
      }
    })
    .sort(
      (a, b) =>
        new Date(b.updated_at) - new Date(a.updated_at) ||
        b.stargazers_count - a.stargazers_count,
    )
}

function decodeXml(text = '') {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
}

function extractTag(block, tag) {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`))
  return match ? decodeXml(match[1].trim()) : ''
}

function extractRepoFromText(text) {
  const match = text.match(/https?:\/\/github\.com\/donkiwicl\/([A-Za-z0-9._-]+)/i)
  if (!match) return { repoName: null, repoUrl: null }
  const repoName = match[1].replace(/[.,;)]+$/, '')
  return {
    repoName,
    repoUrl: `https://github.com/${GITHUB_USER}/${repoName}`,
  }
}

async function fetchYoutubeVideos() {
  const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`
  const res = await fetch(url, { headers: { 'User-Agent': 'donkiwi-cl-sync' } })
  if (!res.ok) {
    throw new Error(`YouTube RSS respondió ${res.status}`)
  }
  const xml = await res.text()
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? []

  return entries
    .map((entry) => {
      const id = extractTag(entry, 'yt:videoId')
      const title = extractTag(entry, 'title')
      const published = extractTag(entry, 'published')
      const description = extractTag(entry, 'media:description')
      const { repoName, repoUrl } = extractRepoFromText(description)
      const video = {
        id,
        title,
        published,
        description,
        url: `https://www.youtube.com/watch?v=${id}`,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        repoName,
        repoUrl,
      }
      return {
        ...video,
        course: classifyVideo(video),
      }
    })
    .filter((v) => Boolean(v.id))
}

async function fetchIssueAnnouncements() {
  const url = `https://api.github.com/repos/${GITHUB_USER}/${SITE_REPO}/issues?labels=aviso&state=open&per_page=10`
  const res = await fetch(url, { headers: githubHeaders() })
  if (!res.ok) return []
  const issues = await res.json()
  if (!Array.isArray(issues)) return []

  return issues
    .filter((issue) => !issue.pull_request)
    .map((issue) => {
      const labelNames = (issue.labels ?? []).map((l) => l.name.toLowerCase())
      const course =
        ['dsy1102', 'dsy1103', 'dsy1104', 'rqy1101'].find((c) => labelNames.includes(c)) ??
        'general'
      const kind = labelNames.includes('evaluacion')
        ? 'evaluacion'
        : labelNames.includes('taller')
          ? 'taller'
          : 'aviso'

      return {
        id: `issue-${issue.number}`,
        title: issue.title,
        summary: (issue.body ?? '').split('\n').find((line) => line.trim())?.slice(0, 220) ?? '',
        date: issue.created_at,
        course,
        kind,
        link: issue.html_url,
        linkLabel: 'Ver detalle en GitHub ↗',
        external: true,
      }
    })
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true })
  const syncedAt = new Date().toISOString()

  const [reposResult, videosResult, announcementsResult] = await Promise.allSettled([
    fetchAllRepos(),
    fetchYoutubeVideos(),
    fetchIssueAnnouncements(),
  ])

  if (reposResult.status === 'fulfilled') {
    await writeFile(
      path.join(OUT_DIR, 'repos.json'),
      JSON.stringify({ syncedAt, user: GITHUB_USER, repos: reposResult.value }, null, 2) + '\n',
    )
    console.log(`✓ repos.json actualizado (${reposResult.value.length} repositorios)`)
  } else {
    console.warn(`⚠ No se pudo sincronizar repos: ${reposResult.reason.message}`)
  }

  if (videosResult.status === 'fulfilled') {
    await writeFile(
      path.join(OUT_DIR, 'videos.json'),
      JSON.stringify(
        {
          syncedAt,
          channelId: YOUTUBE_CHANNEL_ID,
          channelUrl: YOUTUBE_CHANNEL_URL,
          channelName: 'DonKiwiKawaii',
          videos: videosResult.value,
        },
        null,
        2,
      ) + '\n',
    )
    console.log(`✓ videos.json actualizado (${videosResult.value.length} videos)`)
  } else {
    console.warn(`⚠ No se pudo sincronizar videos: ${videosResult.reason.message}`)
  }

  if (announcementsResult.status === 'fulfilled') {
    await writeFile(
      path.join(OUT_DIR, 'announcements.json'),
      JSON.stringify({ syncedAt, items: announcementsResult.value }, null, 2) + '\n',
    )
    console.log(`✓ announcements.json actualizado (${announcementsResult.value.length} avisos desde Issues)`)
  } else {
    console.warn(`⚠ No se pudo sincronizar avisos: ${announcementsResult.reason.message}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
