import { Link } from 'react-router'
import { artworkUrl, capitalize, formatId, getIdFromUrl } from '../services/pokeapi.js'

export default function PokemonCard({ pokemon, from }) {
  const id = getIdFromUrl(pokemon.url)
  return (
    <Link to={`/pokedex/${encodeURIComponent(pokemon.name)}`} state={{ from }} className="card pokemon-card">
      {id !== null && (
        <img src={artworkUrl(id)} alt={pokemon.name} loading="lazy" width="120" height="120" />
      )}
      <span className="pokemon-card__id">{id !== null ? formatId(id) : '#----'}</span>
      <span className="pokemon-card__name">{capitalize(pokemon.name)}</span>
    </Link>
  )
}
