import { useState } from 'react'
import { saveScore } from '../hooks/useGameState'
import TickerTape from '../components/TickerTape'
import { clients } from '../data/clients'

export default function GameOverScreen({ state, dispatch }) {
  const { totalPoints, renewedCount, comboMax } = state
  const [initials, setInitials] = useState('')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    if (!initials.trim()) return
    saveScore({ initials: initials.toUpperCase().slice(0, 3), score: totalPoints, perfect: false, renewed: renewedCount })
    setSaved(true)
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center pb-16 relative overflow-hidden px-4"
      style={{ background: 'linear-gradient(135deg, #1a0505 0%, #200808 50%, #0E0E1A 100%)' }}
    >
      <div style={{
        position: 'absolute',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(255,42,77,0.1) 0%, transparent 70%)',
        top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        pointerEvents: 'none',
      }} />

      <div className="z-10 w-full max-w-lg text-center flex flex-col gap-6">
        <div>
          <div
            className="font-game stamp"
            style={{
              color: '#FF2A4D',
              fontSize: 'clamp(12px, 3vw, 20px)',
              textShadow: '0 0 40px #FF2A4D',
              letterSpacing: '0.1em',
            }}
          >
            PERFORMANCE IMPROVEMENT PLAN
          </div>
          <div className="text-sm mt-3 opacity-60">
            Three churns. The VP of CS is asking questions.
          </div>
        </div>

        <div
          className="font-mono font-bold"
          style={{ fontSize: '48px', color: '#FF2A4D', textShadow: '0 0 20px #FF2A4D66' }}
        >
          {totalPoints.toLocaleString()}
          <span className="text-lg ml-2 opacity-50">PTS</span>
        </div>

        <div
          className="grid grid-cols-3 gap-3 p-4 rounded-xl"
          style={{ background: 'rgba(255,42,77,0.05)', border: '1px solid #FF2A4D22' }}
        >
          <div className="text-center">
            <div className="font-mono font-bold text-xl mb-1" style={{ color: '#00FF88' }}>{renewedCount}</div>
            <div className="font-game" style={{ fontSize: '6px', opacity: 0.5 }}>RENEWED</div>
          </div>
          <div className="text-center">
            <div className="font-mono font-bold text-xl mb-1" style={{ color: '#FF2A4D' }}>3</div>
            <div className="font-game" style={{ fontSize: '6px', opacity: 0.5 }}>CHURNED</div>
          </div>
          <div className="text-center">
            <div className="font-mono font-bold text-xl mb-1" style={{ color: '#FFB800' }}>×{comboMax || 0}</div>
            <div className="font-game" style={{ fontSize: '6px', opacity: 0.5 }}>MAX COMBO</div>
          </div>
        </div>

        <div className="flex justify-center gap-3 flex-wrap">
          {clients.map(c => {
            const cs = state.clients.find(s => s.id === c.id)
            return (
              <div key={c.id} className="flex flex-col items-center gap-1" style={{ opacity: cs?.status === 'pending' ? 0.3 : 1 }}>
                <span style={{ fontSize: '24px', filter: cs?.status === 'churned' ? 'grayscale(1)' : 'none' }}>{c.emoji}</span>
                <span className="font-game" style={{ fontSize: '7px', color: cs?.status === 'renewed' ? '#00FF88' : cs?.status === 'churned' ? '#FF2A4D' : '#888' }}>
                  {cs?.status === 'renewed' ? '✓' : cs?.status === 'churned' ? '✗' : '—'}
                </span>
              </div>
            )
          })}
        </div>

        {!saved ? (
          <div className="p-4 rounded-xl" style={{ background: 'rgba(255,42,77,0.05)', border: '1px solid #FF2A4D33' }}>
            <div className="font-game mb-3" style={{ color: '#FF2A4D', fontSize: '9px' }}>ENTER YOUR INITIALS</div>
            <div className="flex gap-3">
              <input
                maxLength={3}
                value={initials}
                onChange={e => setInitials(e.target.value.toUpperCase())}
                placeholder="ABC"
                className="flex-1 px-4 py-3 rounded-lg font-mono text-lg text-center uppercase"
                style={{ background: '#0E0E1A', border: '2px solid #FF2A4D66', color: '#FF2A4D', outline: 'none' }}
              />
              <button
                onClick={handleSave}
                disabled={!initials.trim()}
                className="px-6 py-3 rounded-lg font-game transition-all hover:scale-105"
                style={{ background: initials.trim() ? '#FF2A4D' : '#333', color: '#fff', fontSize: '9px' }}
              >
                SAVE
              </button>
            </div>
          </div>
        ) : (
          <div className="font-game text-xs" style={{ color: '#00FF88', fontSize: '9px' }}>✓ SCORE SAVED</div>
        )}

        <div className="flex gap-4">
          <button
            onClick={() => dispatch({ type: 'NEXT_RUN' })}
            className="flex-1 py-4 rounded-lg font-game transition-all hover:scale-[1.02]"
            style={{ background: '#FF2A4D', color: '#fff', fontSize: '10px', boxShadow: '0 0 20px #FF2A4D44' }}
          >
            TRY AGAIN
          </button>
          <button
            onClick={() => dispatch({ type: 'GO_HOME' })}
            className="flex-1 py-4 rounded-lg font-game transition-all hover:scale-[1.02]"
            style={{ background: 'transparent', color: '#F5F1E8', fontSize: '10px', border: '2px solid rgba(255,255,255,0.2)' }}
          >
            HOME
          </button>
        </div>
      </div>

      <TickerTape />
    </div>
  )
}
