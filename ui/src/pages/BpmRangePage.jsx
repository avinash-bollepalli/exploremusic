import { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { parseBpmRange, getParentGenresInRange } from '../utils/bpm'
import BpmGenreBadge from '../components/BpmGenreBadge'
import './BpmRangePage.css'

export default function BpmRangePage() {
  const { range }  = useParams()
  const navigate   = useNavigate()
  const parsed     = parseBpmRange(range)
  const isValid    = parsed !== null
  const { low, high, openEnded } = parsed || {}
  // Only parent/standalone genres show here — a genre's own page (reached
  // via its badge's Explore link) is where its child genres live.
  const matches    = isValid ? getParentGenresInRange(range) : []

  // Redirect only if the range itself is malformed — a valid range with no
  // catalogued genres yet still gets its own page (see matches.length below).
  useEffect(() => {
    if (!isValid) navigate('/', { replace: true })
  }, [isValid, navigate])

  if (!isValid) return null

  return (
    <div className="bpm-page page-enter">

      {/* Hero banner */}
      <div className="bpm-hero">
        <div className="bpm-hero__bg" />
        <div className="container bpm-hero__inner">
          <Link to="/" className="bpm-hero__back" id="back-to-home">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            All Genres
          </Link>
          <h1 className="bpm-hero__title">{low}–{openEnded ? `${high}+` : high} BPM</h1>
          <p className="bpm-hero__subtitle">Genres that share this tempo range</p>
        </div>
      </div>

      {/* Matching genres */}
      <section className="bpm-matches" aria-label="Genres in this BPM range">
        <div className="container">
          {matches.length > 0 ? (
            <div className="bpm-matches__grid" role="list">
              {matches.map((g) => (
                <div key={g.id} role="listitem">
                  <BpmGenreBadge genre={g} />
                </div>
              ))}
            </div>
          ) : (
            <p className="bpm-matches__empty">No genres catalogued in this tempo range yet.</p>
          )}
        </div>
      </section>
    </div>
  )
}
