import { Link } from 'react-router'
import { getCourseById } from '../services/courses.js'

export default function MaterialCard({ item, showCourse = true }) {
  const course = getCourseById(item.course)

  return (
    <article className="card card--interactive material-card">
      <div className="material-card__head">
        <span className="tag">{item.type}</span>
        {showCourse && course && (
          <Link to={`/cursos/${course.id}`} className="tag tag--subtle tag--code">
            {course.code}
          </Link>
        )}
      </div>

      <h3>{item.title}</h3>
      <p>{item.summary}</p>

      {item.tags?.length > 0 && (
        <ul className="chips" aria-label="Etiquetas">
          {item.tags.map((tag) => (
            <li key={tag} className="tag tag--subtle">
              {tag}
            </li>
          ))}
        </ul>
      )}

      <footer className="material-card__footer">
        {item.internalTo ? (
          <Link to={item.internalTo} className="btn btn--sm btn--primary">
            {item.actionLabel}
          </Link>
        ) : (
          <a href={item.url} target="_blank" rel="noreferrer" className="btn btn--sm btn--primary">
            {item.actionLabel}
          </a>
        )}
        {item.repoUrl && item.repoUrl !== item.url && (
          <a href={item.repoUrl} target="_blank" rel="noreferrer" className="btn btn--sm btn--ghost">
            Repositorio ↗
          </a>
        )}
      </footer>
    </article>
  )
}
