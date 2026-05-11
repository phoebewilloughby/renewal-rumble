import { useState } from 'react'
import TickerTape from '../components/TickerTape'
import { getLeaderboard, resetLeaderboard } from '../hooks/useGameState'

export default function StartScreen({ dispatch, settings, onSettings }) {
  const [showLeaderboard, setShowLeaderboard] = useState(false)
  const [showHowTo, setShowHowTo] = useState(false)
  const board = getLeaderboard()

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden grid-bg"
      style={{ background: 'linear-gradient(135deg, #0E0E1A 0%, #1B2845 60%, #0E0E1A 100%)' }}
    >
      {/* Ambient orbs */}
      <div style={{
        position: 'absolute', width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(255,184,0,0.06) 0%, transparent 70%)',
        top: '10%', left: '10%', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', width: '300px', height: '300px',
        background: 'radial-gradient(circle, rgba(0,255,136,0.04) 0%, transparent 70%)',
        bottom: '20%', right: '15%', pointerEvents: 'none',
      }} />

      <div className="flex flex-col items-center gap-6 z-10 px-4 pb-16">
        {/* Logo */}
        <div className="text-center">
          <div
            className="font-game neon-flicker mb-2"
            style={{
              fontSize: 'clamp(24px, 5vw, 48px)',
              color: '#FFB800',
              letterSpacing: '0.05em',
              textShadow: '0 0 30px #FFB800, 0 0 60px #FFB80066',
            }}
          >
            RENEWAL<br />RUMBLE
          </div>
          <div
            className="font-mono text-sm"
            style={{ color: '#F5F1E8', opacity: 0.7, letterSpacing: '0.2em' }}
          >
            AN ICONNECTIONS CSM TRAINING GAME
          </div>
        </div>

        {/* Subtitle */}
        <div
          className="text-center text-sm max-w-md leading-relaxed px-4"
          style={{ color: '#F5F1E8', opacity: 0.6 }}
        >
          5 clients. 5 chapters. Countless objections.<br/>
          Survive renewal season. Don't get PIP'd.
        </div>

        {/* Press Start */}
        <button
          onClick={() => dispatch({ type: 'GO_TO_LOADOUT' })}
          className="font-game px-10 py-5 rounded-lg transition-all hover:scale-105 active:scale-95"
          style={{
            background: '#FFB800',
            color: '#0E0E1A',
            fontSize: '14px',
            boxShadow: '0 0 30px #FFB80088',
            animation: 'pulse-gold 2s ease-in-out infinite',
            letterSpacing: '0.05em',
          }}
        >
          ▶ PRESS START
        </button>

        {/* Sub buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => setShowHowTo(true)}
            className="font-game px-4 py-2 rounded transition-all hover:opacity-80"
            style={{ border: '1px solid #FFB80066', color: '#FFB800', fontSize: '8px' }}
          >
            HOW TO PLAY
          </button>
          <button
            onClick={() => setShowLeaderboard(true)}
            className="font-game px-4 py-2 rounded transition-all hover:opacity-80"
            style={{ border: '1px solid #FFB80066', color: '#FFB800', fontSize: '8px' }}
          >
            LEADERBOARD
          </button>
          <button
            onClick={onSettings}
            className="font-game px-4 py-2 rounded transition-all hover:opacity-80"
            style={{ border: '1px solid #FFB80066', color: '#FFB800', fontSize: '8px' }}
          >
            ⚙ SETTINGS
          </button>
        </div>

        {/* Credit */}
        <div className="font-mono text-xs opacity-30 text-center">
          v1.0 — Built for iConnections CSM Team
        </div>
      </div>

      <TickerTape />

      {/* Leaderboard Modal */}
      {showLeaderboard && (
        <Modal onClose={() => setShowLeaderboard(false)} title="🏆 LEADERBOARD">
          {board.length === 0 ? (
            <p className="text-center opacity-50 py-8">No scores yet. Be the first.</p>
          ) : (
            <div className="space-y-2">
              {board.map((entry, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between px-4 py-2 rounded"
                  style={{ background: i === 0 ? 'rgba(255,184,0,0.1)' : 'rgba(255,255,255,0.04)' }}
                >
                  <span className="font-game text-xs" style={{ color: i === 0 ? '#FFB800' : '#F5F1E8' }}>
                    #{i + 1} {entry.initials}
                    {entry.perfect && ' ⭐'}
                  </span>
                  <span className="font-mono font-bold" style={{ color: '#FFB800' }}>
                    {entry.score.toLocaleString()}
                  </span>
                  <span className="text-xs opacity-40">{entry.date}</span>
                </div>
              ))}
            </div>
          )}
          <button
            onClick={() => { resetLeaderboard(); setShowLeaderboard(false) }}
            className="w-full mt-4 py-2 text-xs font-game rounded opacity-40 hover:opacity-70"
            style={{ border: '1px solid #FF2A4D', color: '#FF2A4D' }}
          >
            RESET SCORES
          </button>
        </Modal>
      )}

      {/* How To Play Modal */}
      {showHowTo && (
        <Modal onClose={() => setShowHowTo(false)} title="📖 HOW TO PLAY">
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: '#F5F1E8' }}>
            <p><span style={{ color: '#FFB800' }}>GOAL:</span> Close renewals on at least 3 of 5 clients.</p>
            <p><span style={{ color: '#00FF88' }}>WIN:</span> 3+ renewals. Perfect run = 5/5 +500 bonus.</p>
            <p><span style={{ color: '#FF2A4D' }}>LOSE:</span> 3 churns = Performance Improvement Plan.</p>
            <p><span style={{ color: '#FFB800' }}>RENEWAL PROB:</span> Each answer moves the meter. Keep it above 50% to close the deal.</p>
            <p><span style={{ color: '#00FF88' }}>COMBO:</span> Consecutive optimal answers build a multiplier. One wrong breaks it.</p>
            <p><span style={{ color: '#FF3D8B' }}>POWER-UPS:</span> 3 Phone-a-Colleague uses, 1 Exec Sponsor, 1 Big Guns. Use them wisely — they don't regenerate.</p>
            <p className="text-xs opacity-50">Keyboard shortcuts: 1-4 = select answer. Tab + Enter also works.</p>
          </div>
        </Modal>
      )}
    </div>
  )
}

function Modal({ onClose, title, children }) {
  return (
    <div
      className="fixed inset-0 z-[400] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.8)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md mx-4 rounded-xl overflow-hidden slide-up"
        style={{ background: '#1B2845', border: '1px solid #FFB80066' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid #FFB80022' }}>
          <span className="font-game" style={{ color: '#FFB800', fontSize: '10px' }}>{title}</span>
          <button onClick={onClose} className="text-xl opacity-60 hover:opacity-100">×</button>
        </div>
        <div className="px-6 py-4">{children}</div>
      </div>
    </div>
  )
}
