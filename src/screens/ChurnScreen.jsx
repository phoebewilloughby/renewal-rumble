import { useEffect } from 'react'
import { clients } from '../data/clients'
import { useAudio } from '../hooks/useAudio'
import TickerTape from '../components/TickerTape'

const AUTOPSIES = {
  lattice: "Sarah needed a CSM who would do the work for her. Somewhere in the journey, she felt like just another ticket in the queue. The long emails, the syncs, the to-do lists you created instead of eliminated — they added up. She found a platform that required less of her.",
  nimbus: "Jay moves fast, and he felt like you didn't keep up. He'd been comparing you to competitors since Q2, and the generic outreach in the final chapter sealed it. He wanted to feel like iConnections was built for someone exactly like him. He didn't.",
  apex: "Marcus Chen runs on data, and he never felt like you gave him enough of it. When the QBR numbers didn't line up with his expectations, he had nowhere to anchor his trust. He went back to a platform where he could build his own attribution model.",
  quantum: "Dr. Volkov converted every conversation to a P&L equation and yours didn't balance. She needed hard numbers, delivered in her language. Anecdotes and soft claims were budget line items she couldn't justify. She churned and you knew it was coming.",
  heritage: "William Hartford III doesn't leave — he withdraws. One wrong word, one pushy moment, one thing that smelled 'startup-y,' and he began to distance himself. These relationships take years to build and minutes to lose. You lost it.",
}

export default function ChurnScreen({ state, dispatch }) {
  const { currentClientId, lives, settings } = state
  const { play } = useAudio(settings.soundOn)
  const clientMeta = clients.find(c => c.id === currentClientId)
  const autopsy = AUTOPSIES[currentClientId] || 'The client lost confidence in the value of the platform.'
  const canUseKaitlin = !state.powerUps.bigGunsUsed && !state.kaitlinUsedThisSession

  useEffect(() => {
    play('lifeLost')
  }, [])

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center pb-16 relative overflow-hidden ${!settings.reduceMotion ? 'shake' : ''}`}
      style={{ background: 'linear-gradient(135deg, #1a0505 0%, #200808 50%, #0E0E1A 100%)' }}
    >
      {/* Red glow */}
      <div style={{
        position: 'absolute',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(255,42,77,0.15) 0%, transparent 70%)',
        top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        pointerEvents: 'none',
      }} />

      <div className="z-10 flex flex-col items-center gap-6 px-4 text-center max-w-lg">
        {/* Stamp */}
        <div
          className="stamp font-game"
          style={{
            color: '#FF2A4D',
            fontSize: 'clamp(24px, 5vw, 44px)',
            textShadow: '0 0 40px #FF2A4D',
            letterSpacing: '0.05em',
          }}
        >
          CHURNED ✗
        </div>

        {/* Client faded out */}
        <div className="flex items-center gap-3" style={{ opacity: 0.5, filter: 'grayscale(1)' }}>
          <span style={{ fontSize: '40px' }}>{clientMeta?.emoji}</span>
          <div className="text-left">
            <div className="font-bold text-base" style={{ color: clientMeta?.themeLight }}>
              {clientMeta?.name}
            </div>
            <div className="text-sm opacity-60">{clientMeta?.principal} — HAS LEFT THE BUILDING</div>
          </div>
        </div>

        {/* Lives left */}
        <div
          className="font-game text-sm px-4 py-2 rounded-lg"
          style={{
            background: 'rgba(255,42,77,0.1)',
            border: '1px solid #FF2A4D44',
            color: '#FF2A4D',
            fontSize: '9px',
          }}
        >
          {lives} LIFE{lives !== 1 ? 'S' : ''} REMAINING {'❤️'.repeat(lives)}{'🖤'.repeat(Math.max(0, 3 - lives))}
        </div>

        {/* Autopsy */}
        <div
          className="p-5 rounded-xl text-left"
          style={{ background: 'rgba(255,42,77,0.05)', border: '1px solid #FF2A4D22' }}
        >
          <div className="font-game mb-3" style={{ color: '#FF2A4D', fontSize: '8px' }}>
            📋 POST-MORTEM
          </div>
          <p className="text-sm leading-relaxed" style={{ color: '#F5F1E8', opacity: 0.8, fontFamily: 'Inter' }}>
            {autopsy}
          </p>
        </div>

        {/* Kaitlin override — last resort */}
        {canUseKaitlin && (
          <div className="w-full">
            <div
              className="font-game mb-2 text-center"
              style={{ color: '#FFB800', fontSize: '8px', opacity: 0.7 }}
            >
              WAIT — YOU HAVE ONE LAST OPTION
            </div>
            <button
              onClick={() => dispatch({ type: 'KAITLIN_REVERSE_CHURN' })}
              className="font-game w-full px-6 py-4 rounded-lg transition-all hover:scale-105 active:scale-95"
              style={{
                background: 'linear-gradient(135deg, #1a1400 0%, #2a2200 100%)',
                color: '#FFB800',
                fontSize: '11px',
                border: '2px solid #FFB800',
                boxShadow: '0 0 30px #FFB80044',
                letterSpacing: '0.05em',
              }}
            >
              ⚡ KAITLIN'S EXECUTIVE OVERRIDE
            </button>
            <p
              className="text-center mt-2 opacity-40"
              style={{ fontFamily: 'Inter', fontSize: '11px' }}
            >
              Once per session · Saves the client · Restores a life
            </p>
          </div>
        )}

        {/* Continue */}
        <button
          onClick={() => dispatch({ type: 'CONTINUE_AFTER_CHURN' })}
          className="font-game px-8 py-4 rounded-lg transition-all hover:scale-105 active:scale-95 w-full"
          style={{
            background: '#FF2A4D',
            color: '#fff',
            fontSize: '11px',
            boxShadow: '0 0 20px #FF2A4D44',
          }}
        >
          CONTINUE →
        </button>
      </div>

      <TickerTape />
    </div>
  )
}
