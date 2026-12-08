import { Link } from 'react-router-dom'
import { genres } from '../data/genres'
import './PeoplesChoiceRack.css'

// Parent genres shown in the "People's Choice" rack. Each badge links to the
// genre's existing /genre/:id page — no new pages are created for these.
const PEOPLES_CHOICE_IDS = [
  'death-metal',
  'drum-and-bass',
  'dubstep',
  'experimental',
  'hardcore',
  'hardstyle',
  'hip-hop',
  'house',
  'minimal-techno',
  'psytrance',
  'rock',
  'techno',
  'trance',
  'uk-garage',
]

const genreById = new Map(genres.map((g) => [g.id, g]))
const picks = PEOPLES_CHOICE_IDS.map((id) => genreById.get(id)).filter(Boolean)

export default function PeoplesChoiceRack() {
  return (
    <ul className="pc-rack" role="list">
      {picks.map((g) => (
        <li key={g.id}>
          <Link
            to={`/genre/${g.id}`}
            className="pc-badge"
            aria-label={`${g.name} — open genre page`}
            style={{ '--card-color': g.color, '--card-gradient': g.gradient }}
          >
            <span className="pc-badge__emoji" aria-hidden="true">{g.emoji}</span>
            <span className="pc-badge__name">{g.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
