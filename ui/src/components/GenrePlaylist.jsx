import { useEffect, useRef } from 'react'
import './GenrePlaylist.css'

const IFRAME_API_SRC = 'https://open.spotify.com/embed/iframe-api/v1'

let iframeApiPromise = null

// Spotify only calls window.onSpotifyIframeApiReady once per script load, so
// the promise (and script tag) must be shared across every mount instead of
// created per-component.
function loadIframeApi() {
  if (!iframeApiPromise) {
    iframeApiPromise = new Promise(resolve => {
      window.onSpotifyIframeApiReady = resolve
      const script = document.createElement('script')
      script.src = IFRAME_API_SRC
      script.async = true
      document.body.appendChild(script)
    })
  }
  return iframeApiPromise
}

export default function GenrePlaylist({ playlistId, color }) {
  const mountRef = useRef(null)
  const controllerRef = useRef(null)

  useEffect(() => {
    if (!playlistId) return
    let cancelled = false
    loadIframeApi().then(IFrameAPI => {
      if (cancelled || !mountRef.current) return
      IFrameAPI.createController(
        mountRef.current,
        { uri: `spotify:playlist:${playlistId}`, height: 450 },
        controller => {
          controllerRef.current = controller
        },
      )
    })
    return () => {
      cancelled = true
      controllerRef.current?.destroy()
    }
  }, [playlistId])

  if (!playlistId) return null

  return (
    <section
      className="genre-playlist"
      style={{ '--playlist-color': color }}
      aria-label="Genre playlist preview"
    >
      <h2 className="genre-playlist__title">The Sound of This Genre</h2>
      <p className="genre-playlist__subtitle">Press play on any track</p>
      <div className="genre-playlist__embed" ref={mountRef} />
    </section>
  )
}
