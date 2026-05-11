import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import { clients } from '../data/clients'
import { useAudio } from '../hooks/useAudio'
import TickerTape from '../components/TickerTape'

export default function RenewalWonScreen({ state, dispatch }) {
  const { currentClientId, totalPoints, renewedCount, churnedCount, timMultiYear, settings } = state
  const { play } = useAudio(settings.soundOn)
  const clientMeta = clients.find(c => c.id === currentClientId)
  const clientState = state.clients.find(c => c.id === currentClientId)
  const allDone = renewedCount + churnedCount === 5
  const [pointsShown, setPointsShown] = useState(0)
  const basePoints = timMultiYear ? 250 : 100
  const target = totalPoints

  useEffect(() => {
    play('renewal')
    if (!settings.reduceMotion) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#FFB800', '#00FF88', '#FF3D8B', '#F5F1E8'],
      })
      setTimeout(() => confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FFB800', '#00FF88'],
      }), 300)
      setTimeout(() => confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FF3D8B', '#F5F1E8'],
      }), 500)
    }
    let start = totalPoints - basePoints
    const step = Math.ceil(basePoints / 30)
    const t = setInterval(() => {
      start += step
      if (start >= target) {
        setPointsShown(target)
        clearInterval(t)
      } else {
        setPointsShown(start)
      }
    }, 30)
    return () => clearInterval(t)
  }, [])

  const perfectClient = clientState?.perfectChapters?.length >= 4

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center pb-16 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a1a0a 0%, #0d2010 50%, #0E0E1A 100%)' }}
    >
      {/* Glow */}
      <div style={{
        position: 'absolute',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(0,255,136,0.12) 0%, transparent 70%)',
        top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        pointerEvents: 'none',
      }} />

      <div className="z-10 flex flex-col items-center gap-6 px-4 text-center">
        {/* Big stamp */}
        <div
          className="stamp"
          style={{
            color: '#00FF88',
            fontFamily: 'Press Start 2P',
            fontSize: 'clamp(28px, 6vw, 52px)',
            textShadow: '0 0 40px #00FF88, 0 0 80px #00FF8866',
            letterSpacing: '0.05em',
          }}
        >
          RENEWED ✓
        </div>

        {timMultiYear && (
          <div
            className="pop-in font-game px-4 py-2 rounded-lg"
            style={{
              background: 'rgba(255,184,0,0.15)',
              border: '2px solid #FFB800',
              color: '#FFB800',
              fontSize: '10px',
              boxShadow: '0 0 20px #FFB80066',
            }}
          >
            🐋 MULTI-YEAR LOCK — TIM SECURED THE WHALE
          </div>
        )}

        {/* Client */}
        <div className="flex items-center gap-3">
          <span style={{ fontSize: '48px' }}>{clientMeta?.emoji}</span>
          <div className="text-left">
            <div className="font-bold text-lg" style={{ color: clientMeta?.themeLight }}>
              {clientMeta?.name}
            </div>
            <div className="text-sm opacity-60">{clientMeta?.principal} — RENEWED</div>
          </div>
        </div>

        {/* Points counter */}
        <div
          className="font-mono text-5xl font-bold"
          style={{ color: '#FFB800', textShadow: '0 0 20px #FFB80066' }}
        >
          {pointsShown.toLocaleString()}
          <span className="text-lg ml-2 opacity-60">PTS</span>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-3 gap-4 w-full max-w-sm p-4 rounded-xl"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <StatBox label="RENEWAL BONUS" value={`+${basePoints}`} color="#00FF88" />
          <StatBox label="CLIENTS CLOSED" value={`${renewedCount}/5`} color="#FFB800" />
          <StatBox label="LIVES LEFT" value={'❤️'.repeat(state.lives)} color="#FF3D8B" />
        </div>

        {perfectClient && (
          <div className="font-game text-xs" style={{ color: '#FFB800' }}>
            ⭐ PERFECT CLIENT RUN
          </div>
        )}

        {/* CTA */}
        {allDone ? (
          <button
            onClick={() => dispatch({ type: 'END_RUN' })}
            className="font-game px-8 py-4 rounded-lg transition-all hover:scale-105 active:scale-95"
            style={{
              background: '#FFB800',
              color: '#0E0E1A',
              fontSize: '12px',
              boxShadow: '0 0 30px #FFB80066',
            }}
          >
            VIEW FINAL RESULTS →
          </button>
        ) : (
          <button
            onClick={() => dispatch({ type: 'SELECT_CLIENT', payload: null })}
            className="font-game px-8 py-4 rounded-lg transition-all hover:scale-105 active:scale-95"
            style={{
              background: '#00FF88',
              color: '#0E0E1A',
              fontSize: '12px',
              boxShadow: '0 0 30px #00FF8866',
            }}
          >
            NEXT CLIENT →
          </button>
        )}

        <button
          onClick={() => dispatch({ type: 'START_RUN' })}
          className="text-sm opacity-40 hover:opacity-70 transition-opacity"
        >
          ← Back to client select
        </button>
      </div>

      <TickerTape />
    </div>
  )
}

function StatBox({ label, value, color }) {
  return (
    <div className="text-center">
      <div className="font-mono font-bold text-xl mb-1" style={{ color }}>{value}</div>
      <div className="font-game" style={{ fontSize: '6px', color: '#F5F1E8', opacity: 0.5 }}>{label}</div>
    </div>
  )
}
