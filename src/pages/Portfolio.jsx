import { useState } from 'react'
import { useSearchParams } from 'react-router'
import RepoCard from '../components/RepoCard.jsx'
import { filterRepos, getCatalogMeta, getRepos } from '../services/catalog.js'
import { COURSES } from '../services/courses.js'
import { GITHUB_PROFILE_URL, getLanguages } from '../services/github.js'

const COURSE_OPTIONS = [
  { id: 'all', label: 'Todas las asignaturas' },
  ...COURSES.map((c) => ({ id: c.id, label: `${c.code} · ${c.shortName}` })),
  { id: 'general', label: 'General' },
]

export default function Portfolio() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') ?? ''
  const initialCourse = searchParams.get('curso') ?? 'all'

  const [query, setQuery] = useState(initialQuery)
  const [course, setCourse] = useState(initialCourse)
  const [language, setLanguage] = useState('Todos')
  const [onlyWithPages, setOnlyWithPages] = useState(false)
  const [sort, setSort] = useState('recent')

  const allRepos = getRepos()
  const { reposSyncedAt } = getCatalogMeta()
  const languages = ['Todos', ...getLanguages(allRepos)]
  const visible = filterRepos(allRepos, { query, course, language, onlyWithPages, sort })

  function syncUrl(nextQuery, nextCourse) {
    const next = {}
    if (nextQuery.trim()) next.q = nextQuery.trim()
    if (nextCourse !== 'all') next.curso = nextCourse
    setSearchParams(next, { replace: true })
  }

  function handleQueryChange(value) {
    setQuery(value)
    syncUrl(value, course)
  }

  function handleCourseChange(nextCourse) {
    setCourse(nextCourse)
    syncUrl(query, nextCourse)
  }

  function resetFilters() {
    setQuery('')
    setCourse('all')
    setLanguage('Todos')
    setOnlyWithPages(false)
    setSort('recent')
    setSearchParams({}, { replace: true })
  }

  const syncDate = reposSyncedAt ? new Date(reposSyncedAt).toLocaleDateString('es-CL') : null

  return (
    <section>
      <header className="page-header">
        <p className="eyebrow">Catálogo sincronizado</p>
        <h1>Proyectos y repositorios</h1>
        <p className="lead">
          Explora todos los repositorios públicos de{' '}
          <a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
            github.com/donkiwicl
          </a>{' '}
          clasificados por asignatura, lenguaje o búsqueda libre
          {syncDate ? ` (actualizado el ${syncDate}).` : '.'}
        </p>
      </header>

      <div className="toolbar">
        <div className="toolbar__row">
          <label htmlFor="repo-search" className="sr-only">
            Buscar repositorios
          </label>
          <input
            id="repo-search"
            type="search"
            className="search-input"
            placeholder="Buscar por nombre, tema o tecnología (ej: vivero, jwt, javafx…)"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
          />

          <label htmlFor="repo-sort" className="sr-only">
            Ordenar proyectos
          </label>
          <select
            id="repo-sort"
            className="select-input"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="recent">Más recientes</option>
            <option value="stars">Más estrellas</option>
            <option value="name">Nombre (A-Z)</option>
          </select>

          <label className="toggle-label">
            <input
              type="checkbox"
              checked={onlyWithPages}
              onChange={(e) => setOnlyWithPages(e.target.checked)}
            />
            Solo con sitio / slides
          </label>
        </div>

        <div className="filters" role="group" aria-label="Filtrar por asignatura">
          {COURSE_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={course === option.id ? 'chip chip--active' : 'chip'}
              aria-pressed={course === option.id}
              onClick={() => handleCourseChange(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="filters" role="group" aria-label="Filtrar por lenguaje">
          {languages.map((lang) => (
            <button
              key={lang}
              type="button"
              className={lang === language ? 'chip chip--active' : 'chip'}
              aria-pressed={lang === language}
              onClick={() => setLanguage(lang)}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <p className="muted" role="status">
        {visible.length === 1 ? '1 proyecto' : `${visible.length} proyectos`}
      </p>

      {visible.length > 0 ? (
        <div className="grid grid--repos">
          {visible.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No encontramos repositorios con esos criterios de búsqueda.</p>
          <button type="button" className="btn btn--primary btn--sm" onClick={resetFilters}>
            Restablecer filtros
          </button>
        </div>
      )}
    </section>
  )
}
