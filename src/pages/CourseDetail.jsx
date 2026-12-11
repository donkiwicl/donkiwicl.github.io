import { useState } from 'react'
import { Link, useParams } from 'react-router'
import MaterialCard from '../components/MaterialCard.jsx'
import RepoCard from '../components/RepoCard.jsx'
import VideoCard from '../components/VideoCard.jsx'
import { filterRepos, getCourseOverview } from '../services/catalog.js'
import NotFound from './NotFound.jsx'

export default function CourseDetail() {
  const { courseId } = useParams()
  const overview = getCourseOverview(courseId)

  const [activeTab, setActiveTab] = useState('all')
  const [query, setQuery] = useState('')
  const [language, setLanguage] = useState('Todos')

  if (!overview) return <NotFound />

  const { course, repos, materials, videos, languages } = overview
  const visibleRepos = filterRepos(repos, { query, language, sort: 'recent' })
  const showMaterial = activeTab === 'all' || activeTab === 'material'
  const showVideos = (activeTab === 'all' || activeTab === 'videos') && videos.length > 0
  const showRepos = activeTab === 'all' || activeTab === 'repos'

  return (
    <section>
      <Link to="/" className="back-link">
        ← Volver al inicio
      </Link>

      <header className="page-header">
        <p className="eyebrow">{course.code}</p>
        <h1>{course.name}</h1>
        <p className="lead">{course.summary}</p>
        <ul className="chips" aria-label="Tecnologías del curso">
          {course.stack.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>
      </header>

      <div className="course-tabs" role="tablist" aria-label="Secciones del curso">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'all'}
          className={activeTab === 'all' ? 'chip chip--active' : 'chip'}
          onClick={() => setActiveTab('all')}
        >
          Todo
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'material'}
          className={activeTab === 'material' ? 'chip chip--active' : 'chip'}
          onClick={() => setActiveTab('material')}
        >
          Material ({materials.length})
        </button>
        {videos.length > 0 && (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'videos'}
            className={activeTab === 'videos' ? 'chip chip--active' : 'chip'}
            onClick={() => setActiveTab('videos')}
          >
            Videos ({videos.length})
          </button>
        )}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'repos'}
          className={activeTab === 'repos' ? 'chip chip--active' : 'chip'}
          onClick={() => setActiveTab('repos')}
        >
          Proyectos ({repos.length})
        </button>
      </div>

      {showMaterial && (
        <section className="section-block" style={{ marginTop: 0 }} aria-labelledby="curso-material">
          <div className="section-heading">
            <h2 id="curso-material">Material de apoyo</h2>
          </div>
          {materials.length > 0 ? (
            <div className="grid grid--materials">
              {materials.map((item) => (
                <MaterialCard key={item.id} item={item} showCourse={false} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>Aún no hay guías curadas registradas para esta asignatura.</p>
            </div>
          )}
        </section>
      )}

      {showVideos && (
        <section className="section-block" aria-labelledby="curso-videos">
          <div className="section-heading">
            <h2 id="curso-videos">Clases y talleres en video</h2>
          </div>
          <div className="grid grid--videos">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} showCourse={false} />
            ))}
          </div>
        </section>
      )}

      {showRepos && (
        <section className="section-block" aria-labelledby="curso-repos">
          <div className="section-heading">
            <h2 id="curso-repos">Proyectos y repositorios ({visibleRepos.length})</h2>
          </div>

          <div className="toolbar">
            <div className="toolbar__row">
              <label htmlFor="course-repo-search" className="sr-only">
                Filtrar repositorios del curso
              </label>
              <input
                id="course-repo-search"
                type="search"
                className="search-input"
                placeholder={`Filtrar repositorios de ${course.code}…`}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            {languages.length > 1 && (
              <div className="filters" role="group" aria-label="Filtrar por lenguaje">
                {['Todos', ...languages].map((lang) => (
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
            )}
          </div>

          {visibleRepos.length > 0 ? (
            <div className="grid grid--repos">
              {visibleRepos.map((repo) => (
                <RepoCard key={repo.id} repo={repo} showCourse={false} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No hay repositorios que coincidan con tu filtro.</p>
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => {
                  setQuery('')
                  setLanguage('Todos')
                }}
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </section>
      )}
    </section>
  )
}
