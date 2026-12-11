import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import MaterialCard from '../components/MaterialCard.jsx'
import VideoCard from '../components/VideoCard.jsx'
import {
  getActiveAnnouncements,
  getCourseSummaries,
  getMaterials,
  getRepos,
  getVideos,
} from '../services/catalog.js'
import { getCourseLabel } from '../services/courses.js'
import {
  GITHUB_AVATAR_URL,
  GITHUB_PROFILE_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  SITE_DOMAIN,
  YOUTUBE_CHANNEL_URL,
} from '../services/github.js'

const NOTICE_KIND_LABELS = {
  taller: 'Taller',
  evaluacion: 'Evaluación',
  recurso: 'Recurso',
  aviso: 'Aviso',
}

export default function Home() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const courses = getCourseSummaries()
  const repos = getRepos()
  const videos = getVideos()
  const announcements = getActiveAnnouncements()
  const featuredMaterials = getMaterials().filter((m) => m.featured).slice(0, 4)
  const latestVideos = videos.slice(0, 3)

  function handleSearch(event) {
    event.preventDefault()
    const trimmed = query.trim()
    navigate(trimmed ? `/proyectos?q=${encodeURIComponent(trimmed)}` : '/proyectos')
  }

  return (
    <>
      <section className="hero">
        <img
          className="hero__avatar"
          src={GITHUB_AVATAR_URL}
          alt="Avatar de DonKiwi"
          width="128"
          height="128"
        />
        <div>
          <p className="eyebrow">DUOC UC · Hub Docente · {SITE_DOMAIN}</p>
          <h1>
            Cursos, proyectos y material de <span className="highlight">DonKiwi</span>
          </h1>
          <p className="lead">
            Encuentra en un solo lugar los repositorios de clase por asignatura, presentaciones
            interactivas, guías paso a paso y las clases grabadas en YouTube.
          </p>

          <form className="hero__search" onSubmit={handleSearch} role="search">
            <label htmlFor="home-search" className="sr-only">
              Buscar repositorio o tema
            </label>
            <input
              id="home-search"
              type="search"
              placeholder="Buscar repo o tema (ej: vivero, jwt, docker, scrum…)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="btn btn--primary">
              Buscar
            </button>
          </form>

          <div className="hero__meta">
            <span>{repos.length} repositorios sincronizados</span>
            <span>{videos.length} clases en YouTube</span>
            <span>{courses.length} asignaturas</span>
          </div>
        </div>
      </section>

      {announcements.length > 0 && (
        <section className="section-block" aria-labelledby="heading-avisos">
          <div className="section-heading">
            <h2 id="heading-avisos">Avisos recientes</h2>
          </div>
          <div className="announcements">
            {announcements.slice(0, 3).map((notice) => (
              <article key={notice.id} className="notice">
                <div className="notice__top">
                  <span className={`notice__badge notice__badge--${notice.kind ?? 'aviso'}`}>
                    {NOTICE_KIND_LABELS[notice.kind] ?? 'Aviso'}
                  </span>
                  <span className="muted">
                    {notice.course !== 'general' ? `${getCourseLabel(notice.course)} · ` : ''}
                    {new Date(notice.date).toLocaleDateString('es-CL')}
                  </span>
                </div>
                <h3>{notice.title}</h3>
                <p>{notice.summary}</p>
                {notice.link &&
                  (notice.external ? (
                    <a
                      href={notice.link}
                      target="_blank"
                      rel="noreferrer"
                      className="notice__link"
                    >
                      {notice.linkLabel ?? 'Abrir enlace ↗'}
                    </a>
                  ) : (
                    <Link to={notice.link} className="notice__link">
                      {notice.linkLabel ?? 'Ver más →'}
                    </Link>
                  ))}
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="section-block" aria-labelledby="heading-cursos">
        <div className="section-heading">
          <h2 id="heading-cursos">Asignaturas</h2>
          <Link to="/proyectos" className="section-heading__link">
            Ver todos los repositorios →
          </Link>
        </div>
        <div className="grid grid--courses">
          {courses.map((course) => (
            <Link
              key={course.id}
              to={`/cursos/${course.id}`}
              className="card card--interactive course-card"
            >
              <div className="course-card__head">
                <span className="course-card__code">{course.code}</span>
                <span className="muted" aria-hidden="true">
                  →
                </span>
              </div>
              <h3 className="course-card__title">{course.name}</h3>
              <p className="course-card__summary">{course.summary}</p>
              <div className="course-card__stats">
                <span>{course.repoCount} repos</span>
                <span>{course.materialCount} materiales</span>
                {course.videoCount > 0 && <span>{course.videoCount} videos</span>}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {latestVideos.length > 0 && (
        <section className="section-block" aria-labelledby="heading-videos">
          <div className="section-heading">
            <h2 id="heading-videos">Últimos videos en @DonKiwiKawaii</h2>
            <Link to="/videos" className="section-heading__link">
              Ver los {videos.length} videos →
            </Link>
          </div>
          <div className="grid grid--videos">
            {latestVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>
      )}

      <section className="section-block" aria-labelledby="heading-material">
        <div className="section-heading">
          <h2 id="heading-material">Material de apoyo destacado</h2>
          <Link to="/material" className="section-heading__link">
            Ver todo el material →
          </Link>
        </div>
        <div className="grid grid--materials-featured">
          {featuredMaterials.map((item) => (
            <MaterialCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="section-block" aria-label="Accesos directos">
        <div className="actions">
          <Link to="/proyectos" className="btn btn--primary">
            Buscador global de proyectos
          </Link>
          <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer" className="btn">
            Canal YouTube @DonKiwiKawaii ↗
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="btn">
            Instagram @{INSTAGRAM_HANDLE} ↗
          </a>
          <a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer" className="btn btn--ghost">
            github.com/donkiwicl ↗
          </a>
        </div>
      </section>
    </>
  )
}
