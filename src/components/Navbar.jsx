import { Link, NavLink } from 'react-router'
import { GITHUB_PROFILE_URL, SITE_DOMAIN } from '../services/github.js'

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="container navbar__inner" aria-label="Principal">
        <Link to="/" className="brand">
          <span className="brand__kiwi" aria-hidden="true" />
          <span>DonKiwi</span>
          <span className="brand__domain">{SITE_DOMAIN}</span>
        </Link>
        <ul className="navbar__links">
          <li>
            <NavLink to="/" end>
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink to="/proyectos">Proyectos</NavLink>
          </li>
          <li>
            <NavLink to="/material">Material</NavLink>
          </li>
          <li>
            <NavLink to="/videos">Videos</NavLink>
          </li>
          <li>
            <a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
