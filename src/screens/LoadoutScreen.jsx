import { powerUps } from '../data/clients'

const tim = powerUps.find(p => p.id === 'tim')
const connor = powerUps.find(p => p.id === 'connor')
const helen = powerUps.find(p => p.id === 'helen')
const joe = powerUps.find(p => p.id === 'joe')
const kristan = powerUps.find(p => p.id === 'kristan')
const kaitlin = powerUps.find(p => p.id === 'kaitlin')

export default function LoadoutScreen({ state, dispatch }) {
  const chosen = state.powerUps.execSponsorChosen || 'tim'
  const kaitlinLocked = state.kaitlinUsedThisSession

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 pb-8 pt-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0E0E1A 0%, #1B2845 60%, #0E0E1A 100%)' }}
    >
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="font-game text-xs mb-2" style={{ color: '#FFB800', letterSpacing: '0.2em' }}>
            LOADOUT
          </div>
          <h2 className="text-2xl font-bold" style={{ color: '#F5F1E8' }}>
            Choose Your Executive Sponsor
          </h2>
          <p className="text-sm mt-2 opacity-60">
            You can only bring one. This is a strategic loadout decision.
          </p>
        </div>

        {/* Exec Sponsor choice */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {[tim, connor].map(char => (
            <ExecCard
              key={char.id}
              char={char}
              selected={chosen === char.id}
              onSelect={() => dispatch({ type: 'SET_EXEC_SPONSOR', payload: char.id })}
            />
          ))}
        </div>

        {/* Phone-a-Colleague always available */}
        <div className="mb-6">
          <div className="font-game text-xs mb-3 opacity-60" style={{ color: '#FFB800', letterSpacing: '0.2em' }}>
            PHONE-A-COLLEAGUE — ALWAYS IN YOUR KIT
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[helen, joe, kristan].map(char => (
              <ColleagueCard key={char.id} char={char} />
            ))}
          </div>
        </div>

        {/* Big Guns */}
        <div className="mb-8">
          <div className="font-game text-xs mb-3 opacity-60" style={{ color: '#FFB800', letterSpacing: '0.2em' }}>
            THE BIG GUNS — ONCE PER SESSION
          </div>
          <BigGunsCard char={kaitlin} locked={kaitlinLocked} />
        </div>

        {/* GO button */}
        <button
          onClick={() => dispatch({ type: 'START_RUN' })}
          className="w-full py-4 rounded-lg font-game transition-all hover:scale-[1.02] active:scale-[0.98]"
          style={{
            background: '#FFB800',
            color: '#0E0E1A',
            fontSize: '14px',
            boxShadow: '0 0 30px #FFB80066',
          }}
        >
          ▶ BEGIN RUN
        </button>
      </div>
    </div>
  )
}

function ExecCard({ char, selected, onSelect }) {
  return (
    <button
      onClick={onSelect}
      className="rounded-xl overflow-hidden text-left transition-all hover:scale-[1.02] active:scale-[0.98] relative"
      style={{
        background: '#1B2845',
        border: `2px solid ${selected ? char.theme : 'rgba(255,255,255,0.1)'}`,
        boxShadow: selected ? `0 0 24px ${char.theme}44` : 'none',
        padding: '16px',
      }}
    >
      {selected && (
        <div
          className="absolute top-2 right-2 font-game text-xs px-2 py-1 rounded"
          style={{ background: char.theme, color: '#0E0E1A', fontSize: '7px' }}
        >
          SELECTED ✓
        </div>
      )}
      <div
        className="rounded-lg overflow-hidden mb-3"
        style={{ width: '80px', height: '96px', border: `1px solid ${char.theme}44` }}
      >
        <img
          src={char.portrait}
          alt={char.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div className="font-bold mb-0.5" style={{ color: char.theme }}>{char.name}</div>
      <div className="text-xs opacity-70 mb-2">{char.nickname}</div>
      <div
        className="text-xs px-2 py-1 rounded mb-2 font-game"
        style={{ background: `${char.theme}22`, color: char.theme, fontSize: '7px' }}
      >
        {char.move}
      </div>
      <div className="text-xs leading-relaxed opacity-70">{char.moveDesc}</div>
      {char.specialty && (
        <div className="mt-2 text-xs opacity-50">
          Best for: {char.specialty.join(', ')}
        </div>
      )}
    </button>
  )
}

function ColleagueCard({ char }) {
  return (
    <div
      className="rounded-lg overflow-hidden p-3"
      style={{ background: '#1B2845', border: '1px solid rgba(255,255,255,0.08)' }}
    >
      <div
        className="rounded-lg overflow-hidden mb-2"
        style={{ width: '60px', height: '72px', border: `1px solid ${char.theme}44` }}
      >
        <img
          src={char.portrait}
          alt={char.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div className="font-bold text-sm mb-0.5" style={{ color: char.theme }}>{char.name.split(' ')[0]}</div>
      <div className="text-xs opacity-60 mb-1">{char.nickname}</div>
      <div className="text-xs opacity-60 leading-snug">{char.moveDesc.substring(0, 60)}…</div>
    </div>
  )
}

function BigGunsCard({ char, locked }) {
  return (
    <div
      className="rounded-xl p-4 flex items-center gap-4"
      style={{
        background: '#1B2845',
        border: `2px solid ${locked ? 'rgba(255,255,255,0.1)' : '#FFB80044'}`,
        opacity: locked ? 0.5 : 1,
      }}
    >
      <div
        className="rounded-lg overflow-hidden flex-shrink-0"
        style={{
          width: '80px', height: '96px',
          border: `1px solid ${locked ? 'rgba(255,255,255,0.1)' : '#FFB80066'}`,
          filter: locked ? 'grayscale(1)' : 'none',
        }}
      >
        <img
          src={char.portrait}
          alt={char.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div>
        <div className="font-bold mb-0.5" style={{ color: locked ? '#888' : '#FFB800' }}>{char.name}</div>
        <div className="text-sm opacity-70 mb-2">{char.nickname} — COO</div>
        <div className="text-sm opacity-70 mb-1 leading-relaxed">{char.moveDesc}</div>
        {locked ? (
          <div
            className="font-game text-xs px-2 py-1 rounded inline-block"
            style={{ background: 'rgba(255,255,255,0.05)', color: '#888', fontSize: '7px' }}
          >
            KAITLIN OUT — BACK NEXT SESSION
          </div>
        ) : (
          <div
            className="font-game text-xs px-2 py-1 rounded inline-block"
            style={{ background: 'rgba(255,184,0,0.15)', color: '#FFB800', border: '1px solid #FFB80044', fontSize: '7px' }}
          >
            ⚡ RESERVED FOR BIG MOMENTS
          </div>
        )}
      </div>
    </div>
  )
}
