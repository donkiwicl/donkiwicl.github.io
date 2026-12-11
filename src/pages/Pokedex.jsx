import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import PokemonCard from '../components/PokemonCard.jsx'
import { ErrorMessage, Loading } from '../components/Status.jsx'
import { useFetch } from '../hooks/useFetch.js'
import { PAGE_SIZE, pokemonListUrl } from '../services/pokeapi.js'

export default function Pokedex() {
  // La página actual vive en la URL (?page=2): se puede compartir el link y el botón "atrás" funciona.
  const [searchParams, setSearchParams] = useSearchParams()
  const rawPage = Number(searchParams.get('page'))
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1
  const { data, error, loading } = useFetch(pokemonListUrl(page))

  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const totalPages = data ? Math.max(1, Math.ceil(data.count / PAGE_SIZE)) : 1
  const goToPage = (newPage) => setSearchParams({ page: String(newPage) })
  const currentLocation = page > 1 ? `/pokedex?page=${page}` : '/pokedex'

  function handleSubmit(event) {
    event.preventDefault()
    const name = search.trim().toLowerCase()
    if (name) navigate(`/pokedex/${encodeURIComponent(name)}`, { state: { from: currentLocation } })
  }

  return (
    <section>
      <div className="demo-banner">
        <span>
          <strong>Proyecto anexo · DSY1104:</strong> ejemplo funcional de consumo de API REST,
          paginación por URL y pruebas con Vitest/Playwright.
        </span>
        <Link to="/cursos/dsy1104" className="btn btn--sm">
          Ver curso DSY1104
        </Link>
      </div>

      <header className="page-header">
        <p className="eyebrow">Demo viva · PokeAPI</p>
        <h1>Pokédex</h1>
        <p className="lead">
          Datos obtenidos desde{' '}
          <a href="https://pokeapi.co/" target="_blank" rel="noreferrer">
            PokeAPI
          </a>
          . Haz clic en un Pokémon para ver su detalle.
        </p>
      </header>

      <form className="search" onSubmit={handleSubmit} role="search">
        <label htmlFor="search" className="sr-only">
          Nombre o número del Pokémon
        </label>
        <input
          id="search"
          type="search"
          placeholder="Buscar por nombre o número (ej: pikachu, 25)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="btn btn--primary">
          Buscar
        </button>
      </form>

      {loading && <Loading text="Cargando Pokémon…" />}
      {error && <ErrorMessage error={error} />}

      {data && (
        <>
          {data.results.length > 0 ? (
            <ul className="grid grid--pokemon">
              {data.results.map((pokemon) => (
                <li key={pokemon.name}>
                  <PokemonCard pokemon={pokemon} from={currentLocation} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <p>No hay Pokémon en la página {page} (el máximo es {totalPages}).</p>
              <button type="button" className="btn btn--primary btn--sm" onClick={() => goToPage(1)}>
                Volver a la página 1
              </button>
            </div>
          )}

          <nav className="pagination" aria-label="Paginación">
            <button
              type="button"
              className="btn"
              disabled={page <= 1}
              onClick={() => goToPage(page - 1)}
            >
              ← Anterior
            </button>
            <span>
              Página {page} de {totalPages}
            </span>
            <button
              type="button"
              className="btn"
              disabled={page >= totalPages}
              onClick={() => goToPage(page + 1)}
            >
              Siguiente →
            </button>
          </nav>
        </>
      )}
    </section>
  )
}
