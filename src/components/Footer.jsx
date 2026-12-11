import { Link } from 'react-router'
import { getCatalogMeta } from '../services/catalog.js'
import {
  GITHUB_PROFILE_URL,
  INSTAGRAM_URL,
  SITE_DOMAIN,
  YOUTUBE_CHANNEL_URL,
} from '../services/github.js'

export default function Footer() {
  const { reposSyncedAt } = getCatalogMeta()
  const syncLabel = reposSyncedAt
    ? new Date(reposSyncedAt).toLocaleDateString('es-CL', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : null

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p style={{ margin: 0 }}>
          <strong>{SITE_DOMAIN}</strong> · Recursos y proyectos docentes DUOC UC
          {syncLabel ? ` · Catálogo sincronizado el ${syncLabel}` : ''}
        </p>
        <ul className="footer__links">
          <li>
            <a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </li>
          <li>
            <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer">
              YouTube ↗
            </a>
          </li>
          <li>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
          </li>
          <li>
            <Link to="/pokedex">Demo Pokédex</Link>
          </li>
        </ul>
      </div>
    </footer>
  )
}
