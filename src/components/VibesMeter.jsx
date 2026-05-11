import { useEffect, useState } from 'react'

export default function VibesMeter({ probability, delta, large }) {
  const [anim, setAnim] = useState(null)

  useEffect(() => {
    if (delta > 0) {
      setAnim('bar-rising')
      setTimeout(() => setAnim(null), 1600)
    } else if (delta < 0) {
      setAnim('bar-falling')
      setTimeout(() => setAnim(null), 1600)
    }
  }, [delta, probability])

  const color = probability >= 70 ? '#00FF88'
    : probability >= 50 ? '#FFB800'
    : probability >= 30 ? '#FF3D8B'
    : '#FF2A4D'

  const pct = Math.max(0, Math.min(100, probability))

  return (
    <div className={large ? 'w-full' : 'w-full'}>
      {large && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-game" style={{ color: '#F5F1E8', fontSize: large ? '7px' : '6px' }}>
            RENEWAL PROB.
          </span>
          <span
            className="font-mono font-bold"
            style={{ color, fontSize: large ? '18px' : '13px' }}
          >
            {pct}%
          </span>
        </div>
      )}
      <div
        className="w-full rounded-full overflow-hidden relative"
        style={{
          height: large ? '14px' : '8px',
          background: 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.15)',
        }}
      >
        <div
          className={`h-full rounded-full transition-all duration-700 ${anim || ''}`}
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            boxShadow: `0 0 8px ${color}`,
          }}
        />
      </div>
      {!large && (
        <div className="text-right mt-0.5">
          <span className="font-mono" style={{ color, fontSize: '10px' }}>{pct}%</span>
        </div>
      )}
    </div>
  )
}
