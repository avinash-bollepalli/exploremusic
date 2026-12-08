import { genres } from '../data/genres'

/**
 * Parse a BPM range string into { low, high, openEnded }.
 * Accepts either the en dash used in data files ("20–40") or the ascii
 * hyphen used in URL params ("20-40"), and an optional trailing "+" for
 * open-ended ranges ("180–220+" / "180-220+"). `high` is the literal
 * upper number as written — callers doing overlap math should go through
 * toOverlapTuple(), which substitutes Infinity for an open-ended range.
 * Returns null if the string can't be parsed.
 */
export function parseBpmRange(raw) {
  if (!raw) return null
  const openEnded = raw.endsWith('+')
  const body = openEnded ? raw.slice(0, -1) : raw
  const parts = body.split(/[–-]/).map(Number)
  if (parts.length !== 2 || parts.some(Number.isNaN)) return null
  const [low, high] = parts
  return { low, high, openEnded }
}

function toOverlapTuple(parsed) {
  return [parsed.low, parsed.openEnded ? Infinity : parsed.high]
}

function rangesOverlap([low1, high1], [low2, high2]) {
  return Math.max(low1, low2) <= Math.min(high1, high2)
}

// Other genres (excluding `genre`) whose range overlaps it.
export function getBpmFits(genre) {
  const parsed = parseBpmRange(genre.bpmRange)
  if (!parsed) return []
  const range = toOverlapTuple(parsed)
  return genres.filter((g) => {
    if (g.id === genre.id) return false
    const gParsed = parseBpmRange(g.bpmRange)
    return gParsed && rangesOverlap(range, toOverlapTuple(gParsed))
  })
}

// All genres (including any exact match) whose range overlaps the given
// raw range string — e.g. a bpmBuckets entry's bpmRange, or a /bpm/:range
// URL param. Returns [] for an unparseable string rather than throwing, so
// callers can render an empty state instead of crashing.
export function getGenresInRange(raw) {
  const parsed = parseBpmRange(raw)
  if (!parsed) return []
  const range = toOverlapTuple(parsed)
  return genres.filter((g) => {
    const gParsed = parseBpmRange(g.bpmRange)
    return gParsed && rangesOverlap(range, toOverlapTuple(gParsed))
  })
}

// Same as getGenresInRange(), but with child genres (anything carrying a
// `family`, see data/genres.js) left out — BPM pages only ever surface
// parent/standalone genres. A child genre is reached exclusively through
// its parent's own /genre/:id page (see GenrePage.jsx's sub-genres list).
export function getParentGenresInRange(raw) {
  return getGenresInRange(raw).filter((g) => !g.family)
}
