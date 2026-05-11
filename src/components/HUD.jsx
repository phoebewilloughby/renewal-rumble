import VibesMeter from './VibesMeter'
import { clients } from '../data/clients'

function HeartIcon({ filled, shatter }) {
  return (
    <span
      className={`text-2xl ${shatter ? 'heart-shatter' : ''}`}
      style={{ filter: filled ? 'none' : 'grayscale(1) opacity(0.3)' }}
    >
      {filled ? '❤️' : '🖤'}
    </span>
  )
}

export default function HUD({ state, onPowerUp, chapter, isBoss }) {
  const { lives, totalPoints, combo, currentClientId, clients: clientStates, powerUps, settings } = state
  const clientMeta = clients.find(c => c.id === currentClientId)
  const clientState = clientStates.find(c => c.id === currentClientId)
  const prob = clientState?.renewalProbability ?? 0
  const delta = state.lastProbabilityDelta ?? 0

  const comboColor = combo >= 10 ? '#FF3D8B' : combo >= 5 ? '#FFB800' : combo >= 3 ? '#00FF88' : '#F5F1E8'
  const comboLabel = combo >= 10 ? `×${combo}🔥🔥` : combo >= 5 ? `×${combo}🔥` : combo >= 2 ? `×${combo}` : null

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 flex items-center gap-2 px-3 py-2"
      style={{
        background: 'linear-gradient(180deg, #0E0E1A 0%, rgba(14,14,26,0.95) 100%)',
        borderBottom: `2px solid ${isBoss ? '#FF2A4D' : '#FFB800'}`,
        minHeight: '60px',
      }}
    >
      {/* Lives */}
      <div className="flex items-center gap-0.5 flex-shrink-0">
        {[0,1,2].map(i => (
          <HeartIcon key={i} filled={i < lives} shatter={i === lives && state.shakeScreen} />
        ))}
      </div>

      {/* Points */}
      <div className="flex-shrink-0 ml-2">
        <div className="text-xs font-game" style={{ color: '#FFB800', fontSize: '6px' }}>POINTS</div>
        <div
          className="font-mono font-bold"
          style={{ color: '#FFB800', fontSize: '16px', textShadow: '0 0 10px #FFB80088' }}
        >
          {totalPoints.toLocaleString()}
        </div>
      </div>

      {/* Client + Vibes */}
      {clientMeta && (
        <div className="flex-1 mx-2 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-xs font-bold truncate"
              style={{ color: clientMeta.themeLight, maxWidth: '140px' }}
            >
              {clientMeta.emoji} {clientMeta.name}
            </span>
            {chapter && (
              <span className="text-xs font-game opacity-60 flex-shrink-0" style={{ fontSize: '6px' }}>
                CH.{chapter}{isBoss ? ' 👾 BOSS' : ''}
              </span>
            )}
          </div>
          <VibesMeter probability={prob} delta={delta} />
        </div>
      )}

      {/* Combo */}
      <div className="flex-shrink-0 w-14 text-center">
        {comboLabel ? (
          <div
            className="font-game combo-glow"
            style={{ color: comboColor, fontSize: '11px' }}
          >
            {comboLabel}
          </div>
        ) : (
          <div className="font-game opacity-30" style={{ color: '#F5F1E8', fontSize: '8px' }}>COMBO</div>
        )}
      </div>

      {/* Power-up dock */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <PowerUpBtn
          icon="📞" label="Helen"
          available={!powerUps.helenUsed && powerUps.phoneCalls > 0}
          onClick={() => onPowerUp?.('helen')}
          tip="THE RESET — snaps Renewal Probability to 60%"
        />
        <PowerUpBtn
          icon="🕶️" label="Joe"
          available={!powerUps.joeUsed && powerUps.phoneCalls > 0}
          onClick={() => onPowerUp?.('joe')}
          tip="THE SMOOTH PIVOT — eliminates 2 worst answers"
        />
        <PowerUpBtn
          icon="🎓" label="Kristan"
          available={!powerUps.kristanUsed && powerUps.phoneCalls > 0}
          onClick={() => onPowerUp?.('kristan')}
          tip="OG WISDOM — unlocks optimal with a war story (once per run)"
        />
        <div style={{ width: '1px', height: '28px', background: '#FFB80044', margin: '0 2px' }} />
        <PowerUpBtn
          icon={powerUps.execSponsorChosen === 'tim' ? '🐋' : '✅'}
          label={powerUps.execSponsorChosen === 'tim' ? 'Tim' : 'Connor'}
          available={!powerUps.execSponsorUsed}
          onClick={() => onPowerUp?.('exec')}
          tip={powerUps.execSponsorChosen === 'tim'
            ? 'THE MULTI-YEAR LOCK — auto-wins Renewal Call +250pts'
            : 'THE COMPOUND EFFECT — Renewal Probability +30%'}
        />
        <div style={{ width: '1px', height: '28px', background: '#FFB80044', margin: '0 2px' }} />
        <PowerUpBtn
          icon="⚡"
          label="Kaitlin"
          available={!powerUps.bigGunsUsed && !state.kaitlinUsedThisSession}
          onClick={() => onPowerUp?.('kaitlin')}
          tip="EXECUTIVE OVERRIDE — saves any client from churn"
          ultra
        />
      </div>
    </div>
  )
}

function PowerUpBtn({ icon, label, available, onClick, tip, ultra }) {
  return (
    <button
      onClick={available ? onClick : undefined}
      disabled={!available}
      title={tip}
      className="flex flex-col items-center rounded transition-all"
      style={{
        opacity: available ? 1 : 0.3,
        cursor: available ? 'pointer' : 'not-allowed',
        padding: '2px 4px',
        background: available && ultra ? 'rgba(255,184,0,0.15)' : 'transparent',
        border: available && ultra ? '1px solid #FFB80066' : '1px solid transparent',
        minWidth: '32px',
      }}
    >
      <span style={{ fontSize: '16px', lineHeight: 1 }}>{icon}</span>
      <span className="font-game" style={{ fontSize: '5px', color: available ? '#F5F1E8' : '#888', marginTop: '1px' }}>
        {label}
      </span>
    </button>
  )
}
