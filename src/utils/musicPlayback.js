export const createMusicPlayback = ({
  createAudio,
  onPlayingChange = () => {},
  initialVolume = 0.15,
}) => {
  let audio = null
  let volume = initialVolume

  const stop = ({ notify = true } = {}) => {
    if (!audio) return

    const currentAudio = audio
    audio = null
    currentAudio.onended = null
    currentAudio.pause()

    if (notify) onPlayingChange(false)
  }

  return {
    isPlaying() {
      return audio !== null
    },

    async play() {
      if (audio) return

      const nextAudio = createAudio()
      audio = nextAudio
      nextAudio.loop = false
      nextAudio.volume = volume
      nextAudio.onended = () => {
        if (audio !== nextAudio) return
        audio = null
        onPlayingChange(false)
      }

      try {
        await nextAudio.play()
        if (audio === nextAudio) onPlayingChange(true)
      } catch (error) {
        if (audio === nextAudio) audio = null
        nextAudio.onended = null
        throw error
      }
    },

    pause() {
      stop()
    },

    setVolume(nextVolume) {
      volume = nextVolume
      if (audio) audio.volume = volume
    },

    dispose() {
      stop({ notify: false })
    },
  }
}
