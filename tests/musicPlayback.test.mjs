import assert from 'node:assert/strict'
import test from 'node:test'

import { createMusicPlayback } from '../src/utils/musicPlayback.js'

test('music stays silent until the visitor explicitly starts it', async () => {
  let created = 0
  const states = []
  const audio = {
    loop: true,
    volume: 1,
    playCalls: 0,
    pauseCalls: 0,
    play() {
      this.playCalls += 1
      return Promise.resolve()
    },
    pause() {
      this.pauseCalls += 1
    },
  }

  const playback = createMusicPlayback({
    createAudio: () => {
      created += 1
      return audio
    },
    onPlayingChange: (isPlaying) => states.push(isPlaying),
  })

  assert.equal(created, 0)

  await playback.play()

  assert.equal(created, 1)
  assert.equal(audio.playCalls, 1)
  assert.equal(audio.volume, 0.15)
  assert.equal(audio.loop, false)
  assert.deepEqual(states, [true])

  playback.pause()

  assert.equal(audio.pauseCalls, 1)
  assert.deepEqual(states, [true, false])
})
