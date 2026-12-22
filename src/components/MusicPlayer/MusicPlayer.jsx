import { useEffect, useRef, useState } from 'react'
import { createMusicPlayback } from '../../utils/musicPlayback'
import './MusicPlayer.css'

const MusicPlayer = ({ variant = 'classic' }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.15)
  const playbackRef = useRef(null)
  const isCinematic = variant === 'cinematic'

  if (!playbackRef.current) {
    playbackRef.current = createMusicPlayback({
      createAudio: () => new Audio('/audio/music.mp3'),
      onPlayingChange: setIsPlaying,
      initialVolume: volume,
    })
  }

  useEffect(() => () => {
    playbackRef.current?.dispose()
  }, [])

  // Обновляем громкость
  useEffect(() => {
    playbackRef.current?.setVolume(volume)
  }, [volume])

  const toggleMusic = async () => {
    if (playbackRef.current.isPlaying()) {
      playbackRef.current.pause()
    } else {
      await playbackRef.current.play().catch(() => {})
    }
  }

  return (
    <div className={`music-player${isCinematic ? ' music-player--cinematic' : ''}${isPlaying ? ' music-player--playing' : ''}`}>
      <button
        className="music-player__btn"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Выключить музыку' : 'Включить музыку'}
        title={isPlaying ? 'Выключить музыку' : 'Включить музыку'}
        type="button"
      >
        {isCinematic && !isPlaying ? (
          <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M3 11v3m4-7v11m5-15v18m5-13v9m4-7v4" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 16 16" width="20" height="20" fill="currentColor">
            {isPlaying ? (
              <>
                <rect x="3" y="2" width="3" height="12" />
                <rect x="10" y="2" width="3" height="12" />
              </>
            ) : (
              <>
                <rect x="4" y="2" width="2" height="2" />
                <rect x="6" y="2" width="2" height="2" />
                <rect x="8" y="4" width="2" height="2" />
                <rect x="8" y="6" width="2" height="2" />
                <rect x="8" y="8" width="2" height="2" />
                <rect x="6" y="10" width="4" height="2" />
                <rect x="4" y="12" width="4" height="2" />
                <rect x="10" y="8" width="2" height="2" />
                <rect x="10" y="6" width="2" height="2" />
              </>
            )}
          </svg>
        )}
        <span className="music-player__text">
          {isCinematic ? 'Музыка' : (isPlaying ? 'OFF' : 'ON')}
        </span>
      </button>

      {isPlaying && !isCinematic && (
        <div className="music-player__volume">
          <input
            type="range"
            min="0.05"
            max="0.3"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="music-player__slider"
          />
        </div>
      )}
    </div>
  )
}

export default MusicPlayer
