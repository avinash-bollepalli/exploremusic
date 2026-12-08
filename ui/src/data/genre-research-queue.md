# Genre research queue — everynoise.com import batch

Source: [everynoise.com](https://www.everynoise.com/) (Spotify's full genre taxonomy, ~6,276
microgenres, scraped via its `everynoise1d.cgi?scope=all` listing — the site itself blocks
direct fetches behind a Cloudflare challenge, so this list was pulled from a public mirror of
that same data). Genres are listed in the site's popularity order (most prominent first).

This is the candidate shortlist after filtering the full list down to genres that are:
- **Popular** — high in the site's popularity ranking, not an obscure microgenre.
- **Not local to a country** — excludes anything naming a country/nationality (K-pop, J-rock,
  sertanejo, corridos tumbados, banda, flamenco, grime, amapiano, rap francais, etc.) or tied
  to one specific country/city scene (Atlanta hip-hop, Chicago rap, Memphis hip-hop, etc.),
  even when the genre name itself doesn't literally contain a country word.
- **A real genre, not an editorial/mood tag** — excludes Spotify-internal labels like
  "pov: indie", "sleep", "sped up", "neo mellow", "viral pop".
- **Not already in the catalogue** — checked against the `name`/`spotifyGenre` values
  already present in `genres.js` at the time this list was built.

## Workflow for each genre below

Same process as adding any single genre to this catalogue:

1. **Dedupe check** — re-check `ui/src/data/genres.js` for this genre (by name, by
   `spotifyGenre`, or by an existing genre that is really the same thing under a different
   name). If it's already covered, skip it and note that in your report — do not add a
   duplicate.
2. **Research an accurate, narrow "core tempo" BPM range** — not the full logical extreme a
   genre could ever hit. Aim for a window roughly 15–30 BPM wide reflecting where most real
   tracks in the genre actually sit (the same standard used for every existing entry — e.g.
   Techno is `125–140`, not `60–200`). Cite what you found, briefly, in your output.
3. **Fill in every field** the existing entries use: `id` (kebab-case, unique), `name`,
   `spotifyGenre` (check against Spotify's legacy ~126-value `available-genre-seeds` list; if
   no exact seed exists, use the closest valid parent genre and add a `substituteReason`
   explaining the substitution — see existing entries for the pattern), `emoji`, `origin`
   (one sentence: decade + place/scene), `description` (one sentence), `vibe` (exactly three
   words joined by ` · `), `bpmRange` (as a string, en-dash, e.g. `'110–135'`, `+` suffix only
   for genuinely open-ended extremes), `color`/`gradient` (match the `bpmBuckets.js` entry
   whose range contains your chosen BPM range's low end — copy its hex/gradient), `tags`
   (array of ~4 relevant lowercase tags).
4. **Do NOT edit `ui/src/data/genres.js` directly.** Ten researchers are working through this
   list in parallel batches, and concurrent edits to the same file will clobber each other.
   Instead, append each finished genre as a JS object literal (same shape as the existing
   entries) to your own assigned output file (given in your task prompt), then report back
   once your whole batch is done. The lead will merge every batch into `genres.js` in one
   pass and re-run the BPM-badge-overlap check afterward.

## Candidate list (rank = popularity order on everynoise, lower is more popular)

| Rank | Genre |
|---|---|
| 7 | Dance Pop |
| 8 | Reggaeton |
| 9 | Pop Rap |
| 10 | Modern Rock |
| 13 | Classic Rock |
| 18 | Alternative Metal |
| 25 | Contemporary Country |
| 27 | Soft Rock |
| 28 | Hard Rock |
| 34 | Nu Metal |
| 36 | Country |
| 38 | Post-Grunge |
| 39 | Alternative Rock |
| 47 | Singer-Songwriter |
| 62 | Pop Punk |
| 63 | Gangster Rap |
| 71 | Electro House |
| 79 | Electropop |
| 82 | Pop Rock |
| 91 | New Wave |
| 94 | Folk Rock |
| 96 | Indie Rock |
| 97 | Afrobeats |
| 101 | Indie Pop |
| 105 | Bedroom Pop |
| 107 | Neo Soul |
| 146 | Garage Rock |
| 144 | Tropical House |
| 175 | Metalcore |
| 184 | Grunge |
| 188 | Blues Rock |
| 189 | Salsa |
| 244 | Dancehall |
| 249 | Progressive Rock |
| 254 | Dream Pop |
| 242 | Bachata |
| 247 | Emo |
| 230 | Eurodance |
| 304 | Shoegaze |
| 324 | Rockabilly |
| 340 | Lounge |
| 342 | Bossa Nova |
| 364 | Power Metal |
| 372 | Hyperpop |
| 447 | Industrial |
| 464 | Symphonic Metal |
| 505 | Blues |
| 548 | Ska |
| 569 | Post-Punk |
| 605 | Swing |
| 760 | Chillwave |
| 818 | Deathcore |
| 823 | Big Beat |
| 833 | Doo-Wop |
| 857 | Gospel |
| 985 | New Age |
| 995 | Synthwave |
| 1075 | Future House |
| 1169 | Breakbeat |
| 1182 | Black Metal |
| 1189 | Future Bass |
| 1359 | A Cappella |
| 1567 | Chiptune |
| 1659 | Vaporwave |
| 1810 | Big Band |
| 2020 | Math Rock |
| 2062 | Witch House |
| 2125 | Acid House |
| 2392 | Grindcore |
| 2567 | Acid Jazz |
| 2939 | Opera |
| 3246 | Breakcore |
| 3333 | Hardstyle |
| 4393 | Barbershop |
| 730 | Phonk |

75 genres total. Split into 10 batches of ~7–8 for parallel researcher agents.

### Batch assignment

- **Batch 1**: Dance Pop, Reggaeton, Pop Rap, Modern Rock, Classic Rock, Alternative Metal, Contemporary Country
- **Batch 2**: Soft Rock, Hard Rock, Nu Metal, Country, Post-Grunge, Alternative Rock, Singer-Songwriter
- **Batch 3**: Pop Punk, Gangster Rap, Electro House, Electropop, Pop Rock, New Wave, Folk Rock
- **Batch 4**: Indie Rock, Afrobeats, Indie Pop, Bedroom Pop, Neo Soul, Garage Rock, Tropical House
- **Batch 5**: Metalcore, Grunge, Blues Rock, Salsa, Dancehall, Progressive Rock, Dream Pop
- **Batch 6**: Bachata, Emo, Eurodance, Shoegaze, Rockabilly, Lounge, Bossa Nova
- **Batch 7**: Power Metal, Hyperpop, Industrial, Symphonic Metal, Blues, Ska, Post-Punk
- **Batch 8**: Swing, Chillwave, Deathcore, Big Beat, Doo-Wop, Gospel, New Age
- **Batch 9**: Synthwave, Future House, Breakbeat, Black Metal, Future Bass, A Cappella, Chiptune
- **Batch 10**: Vaporwave, Big Band, Math Rock, Witch House, Acid House, Grindcore, Acid Jazz, Opera, Breakcore, Hardstyle, Barbershop, Phonk
