import { Link } from 'react-router'
import { getCourseById, getCourseLabel } from '../services/courses.js'

export default function RepoCard({ repo, showCourse = true }) {
  const course = repo.course ? getCourseById(repo.course) : null

  return (
    <article className="card card--interactive repo-card">
      <div className="repo-card__top">
        {showCourse &&
          (course ? (
            <Link to={`/cursos/${course.id}`} className="tag tag--code">
              {course.code}
            </Link>
          ) : (
            <span className="tag tag--subtle tag--code">{getCourseLabel(repo.course)}</span>
          ))}
        {repo.language && <span className="tag tag--subtle">{repo.language}</span>}
      </div>

      <h3>
        <a href={repo.html_url} target="_blank" rel="noreferrer" className="mono">
          {repo.name}
        </a>
      </h3>

      <p className="repo-card__desc">{repo.description ?? 'Repositorio de práctica y código de clase.'}</p>

      {repo.pages_url && (
        <div className="repo-card__actions">
          <a href={repo.pages_url} target="_blank" rel="noreferrer" className="btn btn--sm btn--primary">
            Ver sitio / slides ↗
          </a>
        </div>
      )}

      <footer className="repo-card__meta">
        <span title="Estrellas">★ {repo.stargazers_count}</span>
        <span>Actualizado {new Date(repo.updated_at).toLocaleDateString('es-CL')}</span>
      </footer>
    </article>
  )
}
