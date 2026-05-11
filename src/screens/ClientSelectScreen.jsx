import { clients } from '../data/clients'
import TickerTape from '../components/TickerTape'

const DIFFICULTY_LABELS = ['', '★', '★★', '★★★', '★★★★', '★★★★★']

export default function ClientSelectScreen({ state, dispatch }) {
  const { clients: clientStates, lives, totalPoints, renewedCount, churnedCount } = state
  const orderedClients = [...clients].sort((a, b) => a.defaultOrder - b.defaultOrder)

  return (
    <div
      className="min-h-screen flex flex-col pb-16 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0E0E1A 0%, #1B2845 60%, #0E0E1A 100%)' }}
    >
      {/* Top stats */}
      <div
        className="flex items-center justify-between px-6 py-3"
        style={{ borderBottom: '1px solid #FFB80022' }}
      >
        <div className="font-game text-xs" style={{ color: '#FFB800', fontSize: '8px' }}>
          RENEWAL RUMBLE
        </div>
        <div className="flex items-center gap-6">
          <span className="text-sm">{'❤️'.repeat(lives)}{'🖤'.repeat(Math.max(0, 3 - lives))}</span>
          <span className="font-mono font-bold" style={{ color: '#FFB800' }}>
            {totalPoints.toLocaleString()} PTS
          </span>
          <span className="text-xs opacity-60">
            {renewedCount}✅ {churnedCount > 0 && `${churnedCount}💀`}
          </span>
        </div>
      </div>

      {/* Header */}
      <div className="text-center pt-8 pb-4 px-4">
        <div className="font-game mb-2" style={{ color: '#FFB800', fontSize: '10px', letterSpacing: '0.2em' }}>
          SELECT CLIENT
        </div>
        <p className="text-sm opacity-60">
          Win condition: close 3 of 5 renewals. Lose 3 lives = PIP.
        </p>
      </div>

      {/* Carousel */}
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="flex gap-4 overflow-x-auto pb-4 w-full max-w-5xl justify-center flex-wrap">
          {orderedClients.map(client => {
            const cState = clientStates.find(c => c.id === client.id)
            const status = cState?.status
            const isDone = status === 'renewed' || status === 'churned'

            return (
              <ClientCard
                key={client.id}
                client={client}
                cState={cState}
                status={status}
                isDone={isDone}
                onClick={() => !isDone && dispatch({ type: 'SELECT_CLIENT', payload: client.id })}
              />
            )
          })}
        </div>
      </div>

      <TickerTape />
    </div>
  )
}

function ClientCard({ client, cState, status, isDone, onClick }) {
  const renewedCount = 0
  const isRenewed = status === 'renewed'
  const isChurned = status === 'churned'

  return (
    <button
      onClick={onClick}
      disabled={isDone}
      className="flex-shrink-0 rounded-xl overflow-hidden text-left transition-all hover:scale-[1.03] active:scale-[0.97] relative"
      style={{
        width: '180px',
        background: isDone
          ? 'rgba(255,255,255,0.03)'
          : `linear-gradient(135deg, ${client.themeDark} 0%, #1B2845 100%)`,
        border: `2px solid ${isDone ? 'rgba(255,255,255,0.1)' : client.theme}`,
        boxShadow: isDone ? 'none' : `0 0 20px ${client.theme}33`,
        opacity: isDone ? 0.55 : 1,
        cursor: isDone ? 'default' : 'pointer',
      }}
    >
      {/* Status badge */}
      {isRenewed && (
        <div
          className="absolute top-2 right-2 font-game text-xs px-2 py-1 rounded z-10"
          style={{ background: '#00FF88', color: '#0E0E1A', fontSize: '7px' }}
        >
          RENEWED ✓
        </div>
      )}
      {isChurned && (
        <div
          className="absolute top-2 right-2 font-game text-xs px-2 py-1 rounded z-10"
          style={{ background: '#FF2A4D', color: '#fff', fontSize: '7px' }}
        >
          CHURNED ✗
        </div>
      )}

      {/* Client avatar */}
      <div
        className="w-full flex items-center justify-center"
        style={{
          height: '110px',
          background: `linear-gradient(180deg, ${client.theme}33 0%, transparent 100%)`,
          fontSize: '56px',
          filter: isDone ? 'grayscale(1)' : 'none',
        }}
      >
        {client.emoji}
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="font-bold text-sm mb-0.5 truncate" style={{ color: isDone ? '#888' : client.themeLight }}>
          {client.name}
        </div>
        <div className="text-xs opacity-60 mb-1 truncate">{client.principal}</div>
        <div className="text-xs opacity-50 mb-2 truncate">{client.type}</div>

        <div className="flex items-center justify-between mb-2">
          <span className="font-mono font-bold text-xs" style={{ color: client.theme }}>
            {client.aum}
          </span>
          <span style={{ color: client.theme, fontSize: '11px', opacity: 0.8 }}>
            {DIFFICULTY_LABELS[client.difficulty]}
          </span>
        </div>

        {/* Renewal probability */}
        {!isDone && (
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs opacity-40" style={{ fontSize: '9px' }}>RENEWAL PROB.</span>
              <span className="font-mono text-xs" style={{ color: client.themeLight }}>
                {cState?.renewalProbability ?? client.startingProbability}%
              </span>
            </div>
            <div
              className="w-full rounded-full overflow-hidden"
              style={{ height: '4px', background: 'rgba(255,255,255,0.1)' }}
            >
              <div
                style={{
                  width: `${cState?.renewalProbability ?? client.startingProbability}%`,
                  height: '100%',
                  background: client.theme,
                  borderRadius: '999px',
                }}
              />
            </div>
          </div>
        )}

        {/* Teaser */}
        <div className="mt-2 text-xs leading-snug" style={{ color: '#F5F1E8', opacity: 0.5, fontSize: '10px' }}>
          {client.teaser}
        </div>
      </div>
    </button>
  )
}
