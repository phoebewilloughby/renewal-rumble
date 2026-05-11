import { useRef, useCallback } from 'react'

function getCtx() {
  if (typeof window === 'undefined') return null
  if (!window._audioCtx) {
    try {
      window._audioCtx = new (window.AudioContext || window.webkitAudioContext)()
    } catch {
      return null
    }
  }
  // Resume suspended context (browser autoplay policy)
  if (window._audioCtx.state === 'suspended') {
    window._audioCtx.resume()
  }
  return window._audioCtx
}

function playNote(freq, duration, type = 'sine', vol = 0.25, delay = 0) {
  const ctx = getCtx()
  if (!ctx) return
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.type = type
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay)
  gain.gain.setValueAtTime(0.001, ctx.currentTime + delay)
  gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + delay + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration)
  osc.start(ctx.currentTime + delay)
  osc.stop(ctx.currentTime + delay + duration + 0.05)
}

function playNoise(duration, vol = 0.15, delay = 0) {
  const ctx = getCtx()
  if (!ctx) return
  const bufferSize = ctx.sampleRate * duration
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1
  const source = ctx.createBufferSource()
  source.buffer = buffer
  const gain = ctx.createGain()
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 200
  source.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)
  gain.gain.setValueAtTime(vol, ctx.currentTime + delay)
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration)
  source.start(ctx.currentTime + delay)
  source.stop(ctx.currentTime + delay + duration + 0.05)
}

const SOUNDS = {
  correct: () => {
    // Ascending coin-ding: E5 → G5
    playNote(659, 0.12, 'sine', 0.3)
    playNote(784, 0.18, 'sine', 0.25, 0.1)
  },
  acceptable: () => {
    playNote(523, 0.15, 'sine', 0.2)
  },
  wrong: () => {
    // Descending buzz
    playNote(330, 0.1, 'sawtooth', 0.2)
    playNote(220, 0.15, 'sawtooth', 0.18, 0.1)
  },
  trap: () => {
    // Harsh buzzer
    playNote(196, 0.08, 'square', 0.25)
    playNote(146, 0.12, 'square', 0.22, 0.08)
    playNote(110, 0.18, 'square', 0.2, 0.18)
  },
  renewal: () => {
    // C major fanfare: C5 E5 G5 C6
    [523, 659, 784, 1047].forEach((f, i) => playNote(f, 0.35, 'sine', 0.3, i * 0.1))
    // Bass hit
    playNote(130, 0.4, 'triangle', 0.35, 0)
  },
  lifeLost: () => {
    // Low thud + glitch
    playNoise(0.15, 0.2)
    playNote(80, 0.25, 'sawtooth', 0.3, 0.05)
    playNote(60, 0.3, 'square', 0.25, 0.15)
  },
  powerUp: () => {
    // Ascending whoosh
    playNote(440, 0.08, 'sine', 0.2)
    playNote(587, 0.08, 'sine', 0.22, 0.08)
    playNote(880, 0.15, 'sine', 0.3, 0.16)
  },
  kaitlin: () => {
    // Cinematic bass drop
    playNote(55, 0.5, 'sawtooth', 0.4)
    playNote(110, 0.4, 'square', 0.3, 0.1)
    // High shimmer
    playNote(1760, 0.3, 'sine', 0.15, 0.3)
    playNote(2093, 0.4, 'sine', 0.12, 0.4)
  },
  combo: () => {
    // Quick high ping
    playNote(1047, 0.08, 'sine', 0.2)
  },
  gameOver: () => {
    // Descending scale
    [330, 277, 220, 196, 164].forEach((f, i) => playNote(f, 0.2, 'sawtooth', 0.25, i * 0.12))
  },
}

export function useAudio(soundOn = true) {
  const enabled = useRef(soundOn)
  enabled.current = soundOn

  const play = useCallback((soundName) => {
    if (!enabled.current) return
    try {
      SOUNDS[soundName]?.()
    } catch {
      // Silently fail — audio is optional
    }
  }, [])

  return { play }
}
