import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'
import { saveScore } from '../hooks/useGameState'
import { useAudio } from '../hooks/useAudio'
import TickerTape from '../components/TickerTape'
import { clients } from '../data/clients'

export default function EndOfRunScreen({ state, dispatch }) {
  const { renewedCount, churnedCount, totalPoints, lives, settings, comboMax } = state
  const { play } = useAudio(settings.soundOn)
  const isVictory = renewedCount >= 3
  const isPerfect = renewedCount === 5
  const [initials, setInitials] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!isVictory) play('gameOver')
    if (isVictory && !settings.reduceMotion) {
      confetti({ particleCount: 200, spread: 100, origin: { y: 0.4 },
        colors: ['#FFB800', '#00FF88', '#FF3D8B'] })
    }
  }, [])

  const handleSave = () => {
    if (!initials.trim()) return
    saveScore({
      initials: initials.toUpperCase().slice(0, 3),
      score: totalPoints,
      perfect: isPerfect,
      renewed: renewedCount,
    })
    setSaved(true)
  }

  const TITLES = [
    '',
    'MANAGING DIRECTOR MODE',
    'SOLID QUARTER',
    'RENEWALS LOCKED',
    'ON TRACK FOR QUOTA',
    'ALPHA CSM — PERFECT RUN ⭐',
  ]

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center pb-16 relative overflow-hidden px-4"
      style={{
        background: isVictory
          ? 'linear-gradient(135deg, #0a150a 0%, #0f1f0f 50%, #0E0E1A 100%)'
          : 'linear-gradient(135deg, #150a0a 0%, #1f0f0f 50%, #0E0E1A 100%)',
      }}
    >
      <div className="z-10 w-full max-w-lg text-center flex flex-col gap-6">

        {/* Title */}
        {isVictory ? (
          <div>
            <div
              className="font-game mb-2"
              style={{
                color: '#FFB800',
                fontSize: 'clamp(16px, 4vw, 28px)',
                textShadow: '0 0 30px #FFB800',
              }}
            >
              {isPerfect ? '5/5 RENEWALS' : `${renewedCount}/5 RENEWALS`}
            </div>
            <div className="font-game" style={{ color: '#00FF88', fontSize: '11px' }}>
              {TITLES[renewedCount]}
            </div>
          </div>
        ) : (
          <div>
            <div
              className="font-game mb-2"
              style={{
                color: '#FF2A4D',
                fontSize: 'clamp(14px, 3vw, 22px)',
                textShadow: '0 0 30px #FF2A4D',
              }}
            >
              PERFORMANCE IMPROVEMENT PLAN
            </div>
            <div className="font-game text-xs opacity-60" style={{ color: '#FF2A4D', fontSize: '9px' }}>
              3 CHURNS — RUN OVER
            </div>
          </div>
        )}

        {/* Score */}
        <div
          className="font-mono font-bold"
          style={{
            fontSize: 'clamp(32px, 7vw, 56px)',
            color: '#FFB800',
            textShadow: '0 0 20px #FFB80066',
          }}
        >
          {totalPoints.toLocaleString()}
          <span className="text-lg ml-2 opacity-50">PTS</span>
        </div>

        {/* Stats grid */}
        <div
          className="grid grid-cols-4 gap-3 p-4 rounded-xl"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <Stat label="RENEWED" value={renewedCount} color="#00FF88" />
          <Stat label="CHURNED" value={churnedCount} color="#FF2A4D" />
          <Stat label="LIVES LEFT" value={lives} color="#FF3D8B" />
          <Stat label="MAX COMBO" value={`×${comboMax || 0}`} color="#FFB800" />
        </div>

        {/* Client summary */}
        <div className="flex justify-center gap-3 flex-wrap">
          {clients.map(c => {
            const cs = state.clients.find(s => s.id === c.id)
            return (
              <div
                key={c.id}
                className="flex flex-col items-center gap-1"
                style={{ opacity: cs?.status === 'pending' ? 0.3 : 1 }}
              >
                <span style={{ fontSize: '24px', filter: cs?.status === 'churned' ? 'grayscale(1)' : 'none' }}>
                  {c.emoji}
                </span>
                <span
                  className="font-game"
                  style={{
                    fontSize: '7px',
                    color: cs?.status === 'renewed' ? '#00FF88' : cs?.status === 'churned' ? '#FF2A4D' : '#888',
                  }}
                >
                  {cs?.status === 'renewed' ? '✓' : cs?.status === 'churned' ? '✗' : '—'}
                </span>
              </div>
            )
          })}
        </div>

        {/* Leaderboard entry */}
        {!saved ? (
          <div
            className="p-4 rounded-xl"
            style={{ background: 'rgba(255,184,0,0.05)', border: '1px solid #FFB80033' }}
          >
            <div className="font-game mb-3 text-xs" style={{ color: '#FFB800', fontSize: '9px' }}>
              ENTER YOUR INITIALS
            </div>
            <div className="flex gap-3">
              <input
                maxLength={3}
                value={initials}
                onChange={e => setInitials(e.target.value.toUpperCase())}
                placeholder="ABC"
                className="flex-1 px-4 py-3 rounded-lg font-mono text-lg text-center uppercase"
                style={{
                  background: '#0E0E1A',
                  border: '2px solid #FFB80066',
                  color: '#FFB800',
                  outline: 'none',
                }}
              />
              <button
                onClick={handleSave}
                disabled={!initials.trim()}
                className="px-6 py-3 rounded-lg font-game transition-all hover:scale-105"
                style={{
                  background: initials.trim() ? '#FFB800' : '#333',
                  color: '#0E0E1A',
                  fontSize: '9px',
                  cursor: initials.trim() ? 'pointer' : 'not-allowed',
                }}
              >
                SAVE
              </button>
            </div>
          </div>
        ) : (
          <div className="font-game text-xs" style={{ color: '#00FF88', fontSize: '9px' }}>
            ✓ SCORE SAVED TO LEADERBOARD
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => dispatch({ type: 'NEXT_RUN' })}
            className="flex-1 py-4 rounded-lg font-game transition-all hover:scale-[1.02]"
            style={{
              background: '#FFB800',
              color: '#0E0E1A',
              fontSize: '10px',
              boxShadow: '0 0 20px #FFB80066',
            }}
          >
            TRY AGAIN
          </button>
          <button
            onClick={() => dispatch({ type: 'GO_HOME' })}
            className="flex-1 py-4 rounded-lg font-game transition-all hover:scale-[1.02]"
            style={{
              background: 'transparent',
              color: '#F5F1E8',
              fontSize: '10px',
              border: '2px solid rgba(255,255,255,0.2)',
            }}
          >
            HOME
          </button>
        </div>
      </div>

      <TickerTape />
    </div>
  )
}

function Stat({ label, value, color }) {
  return (
    <div className="text-center">
      <div className="font-mono font-bold text-xl mb-1" style={{ color }}>{value}</div>
      <div className="font-game" style={{ fontSize: '6px', color: '#F5F1E8', opacity: 0.5 }}>{label}</div>
    </div>
  )
}
