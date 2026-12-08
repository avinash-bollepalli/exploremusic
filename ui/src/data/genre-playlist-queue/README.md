# Genre playlist rollout queue

Goal: give every genre in `genres.js` a "The Sound of {genre}" playlist entry in
`genrePlaylists.js` (see `GenrePlaylist.jsx`), the same way `riddim-dubstep` was
done first as a pilot (playlist id `5JemXUnCO5ULaqdFJG6d67`).

The full catalogue (2,837 genres as of 2026-11-14) is split into 5 ordered parts
of ~568 genres each, in `genres.js` file order. Each part's `{id, name}` list
lives in `part-N.json` next to this file.

| Part | File | Size | Range | Status |
|---|---|---|---|---|
| 1 | `part-1.json` | 568 | classical → chicago-house | **incomplete** — 416/568 covered (correction: earlier note said 568/568) |
| 2 | `part-2.json` | 568 | g-house → modern-progressive-rock | **substantially incomplete** — 31/568 confirmed, see below |
| 3 | `part-3.json` | 568 | proto-punk → venda-south-african-pop | **paused** (user request, 2026-11-14) — 22/568 confirmed |
| 4 | `part-4.json` | 568 | venda-pop → musica-rapa-nui | **paused** (user request, 2026-11-14) — not started |
| 5 | `part-5.json` | 565 | musica-rondoniense → viola-da-gamba | **paused** (user request, 2026-11-14) — not started |

**Active focus (2026-11-14): part 2 only.** The user asked to pause parts 3-5
and concentrate remaining effort on finishing part 2 before touching
anything else. Don't resume 3/4/5 until the user asks again.

## Part 2 status (as of 2026-11-14)

Only 31 of 568 genres got a confirmed playlist before the run was cut short.
**The bottleneck was not low hit-rate — it was WebSearch's session-wide budget**
(shared across every parallel agent in the session, ~200 calls total, refills
~100/hour). 8 agents were launched in parallel right after part 1 had already
used most of the budget, so most agents got through only 10-20 of their 71
genres (two got zero) before every search started returning "budget used up."

Per-chunk detail (chunk N = genres N*71..(N+1)*71 of `part-2.json`, 0-indexed):
- Chunk 1 (g-house…industrial-techno): 0/71 searched — budget exhausted before first call.
- Chunk 2 (hard-industrial-techno…straight-ahead-jazz): 10/71 searched, 9 confirmed.
- Chunk 3 (trad-jazz-catala…latin-metal): 16/71 searched, 8 confirmed.
- Chunk 4 (latin-pop…medieval-rock): 0/71 searched — budget exhausted before first call.
- Chunk 5 (meditation-new-age…nasheed): ~16/71 searched, 5 confirmed.
- Chunk 6 (sholawat…pops-orchestra): 12/71 searched, 7 confirmed.
- Chunk 7 (symphonic-rock…diy-pop-punk): 11/71 searched, 2 confirmed.
- Chunk 8 (neon-pop-punk…modern-progressive-rock): 0/71 searched — budget exhausted before first call.

**To resume**: wait ~1 hour for the WebSearch budget to refill (or run in a
fresh session), then re-run the same 8-chunk approach over `part-2.json`,
skipping any id already present in `genrePlaylists.js`. Launch agents one or
two at a time rather than all 8 at once to avoid re-exhausting the shared
budget immediately — that's what caused this shortfall.

## Part 3 status (as of 2026-11-14)

Only 22 of 568 genres confirmed, chunks 1 and 2 only (of the usual 8-chunk
split over `part-3.json`). Launched just 2 agents this time (not 8) as a
deliberate test of whether the budget had refilled since part 2 — it had
**not**: both agents still hit "budget used up" after only ~15-20 searches
each. This confirms the budget genuinely needs real wall-clock time to
refill; launching fewer agents doesn't help if the budget is already near
zero.

- Chunk 1 (proto-punk…virginia-punk): 15/71 searched, 8 confirmed. Remaining
  ~56 never attempted: psychedelic-soul, deep-psychobilly, dark-psytrance,
  deep-psytrance, progressive-psytrance, deep-full-on, full-on,
  full-on-groove, deep-darkpsy, oa-psytrance, goa-trance, punk, and every
  `*-punk` regional variant (adelaide-punk through virginia-punk).
- Chunk 2 (queercore…chanson-quebecois): 20/71 searched, 13 confirmed (3 more
  via incidental cross-reference hits). Remaining ~50 never attempted:
  trap-soul, rkt, rage-rap, rai, deep-rai, rai-algerien, rajasthani*,
  ranchera/cumbia-ranchera, rap-metal*, rap-rock, rawstyle, rebetiko, every
  `*-reggae`/`*-reggaeton` variant, regional-song, and the chanson/canzone
  entries.
- Chunks 3-8 (chanson-virale…venda-south-african-pop): not started at all.

**To resume**: do not launch more agents until real time has passed (check
with a single small test search first, or just wait ~1 hour from
2026-11-14's session). Resume with chunks 3-8 fresh, and re-attempt chunks
1-2's unattempted genre lists above (the "searched but no match" genres in
each chunk's original report don't need re-checking — those were genuine
misses, not budget cutoffs).

## Workflow for each part

1. For every `{id, name}` in the part's JSON list, search for a Spotify playlist
   titled exactly **"The Sound of {name}"** (Spotify's own algorithmic genre
   playlist series, the same series `riddim-dubstep` came from).
2. Only accept a **high-confidence, direct match** — a real `open.spotify.com/
   playlist/<22-char-id>` or `spotify:playlist:<id>` link that's clearly tied to
   that exact playlist title. Never guess or fabricate an id.
3. Most of the ~2,720 regional/sub-genre entries (country-specific dancehall
   variants, etc. — added via the `COUNTRY_GENRE.md`/`GENRES.md` research
   queue) are custom labels for this project, not official Spotify genre tags,
   so expect a low hit rate on those. That's expected, not a bug — skip them.
4. Report back only the confirmed `id: playlistId` pairs (skip-list doesn't
   need reporting individually, just a count). These get merged into
   `genrePlaylists.js` by whoever runs the batch.
5. Update the status table above to "done" and record how many of the part's
   genres got a confirmed playlist.

## Part 2 update (resumed run)

- Chunk 4 (latin-pop → medieval-rock): all 71 searched, 39 confirmed and oEmbed-verified.
- Chunk 8 (neon-pop-punk → modern-progressive-rock): all 71 searched, 33 confirmed and oEmbed-verified.
- Part 2 confirmed total: 108 of 568 (earlier chunks 1-3, 5-7 still partial).
- Remaining unsearched/incomplete: chunks 1, 2, 3, 5, 6, 7 (see per-chunk notes above).
- Near-misses not merged (strict title rule): latinx-alternative ("LatinX Alternative"), bornehistorier ("Børnehistorier"), maori and waiata-maori ("Waiata Māori", same playlist), plus genres where only a track title or user-path/embed link surfaced.

## Correction (2026-11-15)

Part 1 is 416/568, not 568/568. The 152 unresolved genres (failed or never-verified searches) still need a pass. Part 2 is at 130/568 covered, after merging chunks 1-3 and 4/8 hits.
