import { Link, useLocation, useParams } from 'react-router'
import { ErrorMessage, Loading } from '../components/Status.jsx'
import { useFetch } from '../hooks/useFetch.js'
import { STAT_LABELS, artworkUrl, capitalize, formatId, pokemonUrl } from '../services/pokeapi.js'

const MAX_STAT = 255

export default function PokemonDetail() {
  const { name } = useParams()
  const location = useLocation()
  const backTo = location.state?.from ?? '/pokedex'
  const { data: pokemon, error, loading } = useFetch(pokemonUrl(name))

  return (
    <section>
      <Link to={backTo} className="back-link">
        ← Volver a la Pokédex
      </Link>

      {loading && <Loading text={`Buscando a ${name}…`} />}
      {error && <ErrorMessage error={new Error(`no encontramos a "${name}" (${error.message})`)} />}

      {pokemon && (
        <article className="card detail">
          <img
            className="detail__img"
            src={pokemon.sprites.other?.['official-artwork']?.front_default ?? artworkUrl(pokemon.id)}
            alt={pokemon.name}
            width="280"
            height="280"
          />
          <div className="detail__info">
            <p className="pokemon-card__id">{formatId(pokemon.id)}</p>
            <h1>{capitalize(pokemon.name)}</h1>
            <ul className="chips" aria-label="Tipos">
              {pokemon.types.map(({ type }) => (
                <li key={type.name} className={`tag type type--${type.name}`}>
                  {type.name}
                </li>
              ))}
            </ul>
            <dl className="detail__facts">
              <div>
                <dt>Altura</dt>
                <dd>{pokemon.height / 10} m</dd>
              </div>
              <div>
                <dt>Peso</dt>
                <dd>{pokemon.weight / 10} kg</dd>
              </div>
            </dl>
            <h2>Estadísticas base</h2>
            <ul className="stats">
              {pokemon.stats.map(({ stat, base_stat }) => {
                const label = STAT_LABELS[stat.name] ?? stat.name
                const pct = Math.min(100, (base_stat / MAX_STAT) * 100)
                return (
                  <li key={stat.name}>
                    <span className="stats__label">{label}</span>
                    <span className="stats__value">{base_stat}</span>
                    <span
                      className="stats__bar"
                      role="progressbar"
                      aria-label={label}
                      aria-valuenow={base_stat}
                      aria-valuemin={0}
                      aria-valuemax={MAX_STAT}
                    >
                      <span style={{ width: `${pct}%` }} />
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </article>
      )}
    </section>
  )
}
