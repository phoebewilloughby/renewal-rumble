import { useEffect, useState } from 'react'
import { powerUps } from '../data/clients'
import { useAudio } from '../hooks/useAudio'

const WAR_STORIES = {
  lattice: "I've seen this exact play with a burned-out PE firm in 2019. We sent three-page emails. They churned. One line. Action item. Done. That's what wins here.",
  nimbus: "Jay reminds me of every ambitious founder I've handled since 2022. They want to feel exclusive, not managed. Give him the 'insiders-only' framing and watch him lean in.",
  apex: "Marcus is classic ex-Bridgewater: he needs your logic to be airtight before he'll agree with it. I've won three of these by leading with attribution data, not relationship talk.",
  quantum: "Dr. Volkov is a quant. In 2022 I closed a $2.1B fund by translating every value proposition into basis points. Do the math before the call. Don't wing it.",
  heritage: "Hartford family offices have walked on me twice for moving too fast. In 2019, I slowed down, referenced a specific Global Alts moment, and closed a five-year relationship. Pace is everything.",
}

const ACTIVATION_CONFIGS = {
  helen: {
    overlay: 'rgba(255, 184, 0, 0.15)',
    glow: '#FFB800',
    title: '"Take a breath. I\'ve got you."',
    subtitle: 'THE RESET — Renewal Probability → 60%',
    bgGradient: 'radial-gradient(ellipse, rgba(255,184,0,0.2) 0%, transparent 70%)',
  },
  joe: {
    overlay: 'rgba(110, 198, 255, 0.15)',
    glow: '#6EC6FF',
    title: '"Let me handle this one."',
    subtitle: 'THE SMOOTH PIVOT — 2 worst answers eliminated',
    bgGradient: 'radial-gradient(ellipse, rgba(110,198,255,0.2) 0%, transparent 70%)',
  },
  kristan: {
    overlay: 'rgba(200, 160, 160, 0.3)',
    glow: '#CC2E7A',
    title: '"I\'ve seen this exact play before. In 2019. In 2022. Listen up."',
    subtitle: 'OG WISDOM — Optimal answer revealed',
    bgGradient: 'radial-gradient(ellipse, rgba(204,46,122,0.15) 0%, transparent 70%)',
    sepia: true,
  },
  tim: {
    overlay: 'rgba(255,184,0,0.1)',
    glow: '#FFB800',
    title: '"You called the right guy. Let me reel them in."',
    subtitle: '🐋 THE MULTI-YEAR LOCK — Client secured +250pts',
    bgGradient: 'radial-gradient(ellipse, rgba(255,184,0,0.2) 0%, transparent 70%)',
    bw: true,
  },
  connor: {
    overlay: 'rgba(0,255,136,0.1)',
    glow: '#00FF88',
    title: '"Buckle up, we\'re scaling this."',
    subtitle: '✅ THE COMPOUND EFFECT — Renewal Probability +30%',
    bgGradient: 'radial-gradient(ellipse, rgba(0,255,136,0.2) 0%, transparent 70%)',
  },
  kaitlin: {
    overlay: 'rgba(255,255,255,0.95)',
    glow: '#FFB800',
    title: '"I\'ll take it from here."',
    subtitle: '⚡ EXECUTIVE OVERRIDE — Client saved. Kaitlin out.',
    bgGradient: 'linear-gradient(180deg, #1B2845 0%, #0E0E1A 100%)',
    override: true,
  },
}

export default function PowerUpAnimation({ powerUpId, clientId, onDismiss, reduceMotion, soundOn }) {
  const [phase, setPhase] = useState(1) // 1=enter, 2=hold, 3=exit
  const [warStory, setWarStory] = useState('')
  const { play } = useAudio(soundOn)

  const cfg = ACTIVATION_CONFIGS[powerUpId] || {}
  const charData = powerUps.find(p => p.id === powerUpId)

  useEffect(() => {
    play(powerUpId === 'kaitlin' ? 'kaitlin' : 'powerUp')
    if (powerUpId === 'kristan' && clientId) {
      setWarStory(WAR_STORIES[clientId] || WAR_STORIES.apex)
    }
    const t1 = setTimeout(() => setPhase(2), 400)
    const t2 = setTimeout(() => {
      if (powerUpId !== 'kaitlin') {
        onDismiss()
      }
    }, powerUpId === 'kaitlin' ? 4000 : 2500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [powerUpId])

  if (!powerUpId || !charData) return null

  if (powerUpId === 'kaitlin') {
    return <KaitlinOverride cfg={cfg} charData={charData} onDismiss={onDismiss} phase={phase} />
  }

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center"
      style={{
        background: cfg.sepia
          ? 'rgba(20,15,10,0.92)'
          : `linear-gradient(135deg, #0E0E1A 0%, #1B2845 100%)`,
        filter: cfg.sepia ? 'sepia(0.8)' : 'none',
      }}
      onClick={onDismiss}
    >
      <div className={`flex flex-col items-center gap-4 px-8 ${reduceMotion ? '' : 'pop-in'}`}>
        {/* Portrait */}
        <div
          className="rounded-2xl overflow-hidden relative"
          style={{
            width: '200px',
            height: '240px',
            border: `3px solid ${cfg.glow}`,
            boxShadow: `0 0 40px ${cfg.glow}66`,
            filter: cfg.bw ? 'grayscale(1)' : cfg.sepia ? 'sepia(1)' : 'none',
          }}
        >
          <img
            src={charData.portrait}
            alt={charData.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {cfg.sepia && (
            <div
              style={{
                position: 'absolute',
                bottom: 8,
                right: 8,
                background: '#CC2E7A',
                borderRadius: '4px',
                padding: '2px 6px',
                color: '#fff',
                fontSize: '10px',
                fontFamily: 'JetBrains Mono',
                filter: 'none',
              }}
            >
              RED LIP — UNFILTERED
            </div>
          )}
        </div>

        {/* Name + title */}
        <div className="text-center">
          <div className="font-game mb-1" style={{ color: cfg.glow, fontSize: '12px' }}>
            {charData.name}
          </div>
          <div className="text-sm opacity-70">{charData.nickname}</div>
        </div>

        {/* Tagline */}
        <div
          className="text-center font-mono text-lg font-bold max-w-md"
          style={{ color: '#F5F1E8', textShadow: `0 0 20px ${cfg.glow}` }}
        >
          {cfg.title}
        </div>

        {/* War story for Kristan */}
        {powerUpId === 'kristan' && warStory && (
          <div
            className="text-center max-w-md text-sm leading-relaxed mt-2 p-4 rounded-lg"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#F5F1E8',
              fontFamily: 'Inter',
            }}
          >
            {warStory}
          </div>
        )}

        {/* Move name */}
        <div
          className="font-game text-center px-6 py-3 rounded-lg"
          style={{
            background: `${cfg.glow}22`,
            border: `1px solid ${cfg.glow}`,
            color: cfg.glow,
            fontSize: '9px',
          }}
        >
          {cfg.subtitle}
        </div>

        <div className="text-xs opacity-40 mt-2">tap to continue</div>
      </div>
    </div>
  )
}

function KaitlinOverride({ cfg, charData, onDismiss, phase }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const timings = [0, 500, 1000, 2000, 3500]
    const timers = timings.map((t, i) => setTimeout(() => setStep(i), t))
    const done = setTimeout(onDismiss, 5000)
    return () => { timers.forEach(clearTimeout); clearTimeout(done) }
  }, [])

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center overflow-hidden">
      {/* White flash */}
      {step >= 1 && (
        <div
          className="absolute inset-0"
          style={{
            background: 'white',
            animation: 'white-flash 0.5s ease-out forwards',
            zIndex: 400,
          }}
        />
      )}

      {/* Kaitlin scene */}
      {step >= 2 && (
        <div
          className="relative flex flex-col items-center gap-4 z-[500] pop-in"
          style={{ width: '100%', maxWidth: '600px', padding: '32px' }}
        >
          {/* NYC skyline hint */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, #1B2845 0%, #0E0E1A 100%)',
              zIndex: -1,
            }}
          />

          {/* Portrait */}
          <div
            style={{
              width: '240px',
              height: '290px',
              border: '3px solid #FFB800',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 0 60px #FFB80066',
            }}
          >
            <img
              src={charData.portrait}
              alt="Kaitlin Malin"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Tagline types out */}
          {step >= 3 && (
            <div
              className="font-game text-center"
              style={{
                color: '#FFB800',
                fontSize: '14px',
                textShadow: '0 0 30px #FFB800',
                animation: 'override-text 0.6s ease-out forwards',
                letterSpacing: '0.05em',
              }}
            >
              "I'll take it from here."
            </div>
          )}

          {/* OVERRIDE stamp */}
          {step >= 4 && (
            <div
              className="stamp"
              style={{
                color: '#FFB800',
                fontFamily: 'Press Start 2P',
                fontSize: '20px',
                border: '4px solid #FFB800',
                padding: '8px 20px',
                borderRadius: '4px',
                textShadow: '0 0 20px #FFB800',
                boxShadow: '0 0 40px #FFB80066',
                letterSpacing: '0.1em',
              }}
            >
              EXECUTIVE OVERRIDE
            </div>
          )}
        </div>
      )}
    </div>
  )
}
