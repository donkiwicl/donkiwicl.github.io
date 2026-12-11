import { useState } from 'react'
import VideoCard from '../components/VideoCard.jsx'
import { filterVideos, getCatalogMeta, getVideos } from '../services/catalog.js'
import { COURSES } from '../services/courses.js'
import { YOUTUBE_CHANNEL_NAME, YOUTUBE_CHANNEL_URL } from '../services/github.js'

export default function Videos() {
  const [query, setQuery] = useState('')
  const [course, setCourse] = useState('all')

  const allVideos = getVideos()
  const { videosSyncedAt } = getCatalogMeta()
  const availableCourseIds = new Set(allVideos.map((v) => v.course))

  const courseOptions = [
    { id: 'all', label: 'Todos los videos' },
    ...COURSES.filter((c) => availableCourseIds.has(c.id)).map((c) => ({
      id: c.id,
      label: `${c.code} · ${c.shortName}`,
    })),
    ...(availableCourseIds.has('general') ? [{ id: 'general', label: 'Canal / General' }] : []),
  ]

  const visible = filterVideos(allVideos, { query, course })
  const syncDate = videosSyncedAt ? new Date(videosSyncedAt).toLocaleDateString('es-CL') : null

  return (
    <section>
      <header className="page-header page-header__row">
        <div>
          <p className="eyebrow">YouTube · @{YOUTUBE_CHANNEL_NAME}</p>
          <h1>Clases y talleres en video</h1>
          <p className="lead">
            Videos sincronizados automáticamente desde el canal de YouTube con enlace directo al
            repositorio de cada clase{syncDate ? ` (actualizado el ${syncDate}).` : '.'}
          </p>
        </div>
        <a
          href={YOUTUBE_CHANNEL_URL}
          target="_blank"
          rel="noreferrer"
          className="btn btn--primary"
        >
          Ir al canal en YouTube ↗
        </a>
      </header>

      <div className="toolbar">
        <div className="toolbar__row">
          <label htmlFor="video-search" className="sr-only">
            Buscar videos
          </label>
          <input
            id="video-search"
            type="search"
            className="search-input"
            placeholder="Buscar clase, taller o tema (ej: Vivero, JDBC, JavaFX, Examen…)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="filters" role="group" aria-label="Filtrar videos por asignatura">
          {courseOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className={course === option.id ? 'chip chip--active' : 'chip'}
              aria-pressed={course === option.id}
              onClick={() => setCourse(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <p className="muted" role="status">
        {visible.length === 1 ? '1 video' : `${visible.length} videos`}
      </p>

      {visible.length > 0 ? (
        <div className="grid grid--videos">
          {visible.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No encontramos videos con ese filtro.</p>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => {
              setQuery('')
              setCourse('all')
            }}
          >
            Mostrar todos los videos
          </button>
        </div>
      )}
    </section>
  )
}
