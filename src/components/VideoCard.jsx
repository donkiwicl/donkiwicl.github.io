import { useState } from 'react'
import { Link } from 'react-router'
import { getCourseById } from '../services/courses.js'

export default function VideoCard({ video, showCourse = true }) {
  const [playing, setPlaying] = useState(false)
  const course = getCourseById(video.course)
  const dateLabel = video.published
    ? new Date(video.published).toLocaleDateString('es-CL', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : ''

  return (
    <article className="card video-card">
      <div className="video-card__media">
        {playing ? (
          <iframe
            className="video-card__iframe"
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="video-card__thumb-btn"
            aria-label={`Reproducir ${video.title}`}
            onClick={() => setPlaying(true)}
          >
            <img src={video.thumbnail} alt={video.title} loading="lazy" width="480" height="360" />
            <span className="video-card__play" aria-hidden="true">
              ▶
            </span>
          </button>
        )}
      </div>

      <div className="video-card__body">
        <div className="video-card__meta">
          {showCourse &&
            (course ? (
              <Link to={`/cursos/${course.id}`} className="tag tag--code">
                {course.code}
              </Link>
            ) : (
              <span className="tag tag--subtle">Canal</span>
            ))}
          {dateLabel && <time dateTime={video.published}>{dateLabel}</time>}
        </div>

        <h3>{video.title}</h3>
        {video.description && <p className="video-card__desc">{video.description}</p>}

        <footer className="video-card__links">
          <a href={video.url} target="_blank" rel="noreferrer" className="btn btn--sm btn--ghost">
            Ver en YouTube ↗
          </a>
          {video.repoUrl && (
            <a href={video.repoUrl} target="_blank" rel="noreferrer" className="btn btn--sm">
              Repo: {video.repoName} ↗
            </a>
          )}
        </footer>
      </div>
    </article>
  )
}
