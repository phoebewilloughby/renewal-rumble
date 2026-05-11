import { useEffect, useState } from 'react'

const TYPE_CONFIG = {
  optimal: { color: '#00FF88', label: '✅ OPTIMAL', bg: 'rgba(0,255,136,0.08)' },
  acceptable: { color: '#FFB800', label: '⚡ ACCEPTABLE', bg: 'rgba(255,184,0,0.08)' },
  suboptimal: { color: '#FF3D8B', label: '⚠️ SUBOPTIMAL', bg: 'rgba(255,61,139,0.08)' },
  trap: { color: '#FF2A4D', label: '💀 TRAP', bg: 'rgba(255,42,77,0.08)' },
}

export default function CoachingModal({ show, type, text, onContinue, reduceMotion }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (show) {
      setTimeout(() => setVisible(true), 50)
    } else {
      setVisible(false)
    }
  }, [show])

  if (!show) return null

  const cfg = TYPE_CONFIG[type] || TYPE_CONFIG.acceptable

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={onContinue}
    >
      <div
        className={`w-full max-w-2xl mx-4 mb-20 rounded-t-2xl rounded-b-lg overflow-hidden ${reduceMotion ? '' : 'slide-up'}`}
        style={{
          background: '#1B2845',
          border: `2px solid ${cfg.color}`,
          boxShadow: `0 0 40px ${cfg.color}44`,
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-6 py-3 flex items-center justify-between"
          style={{ background: cfg.bg, borderBottom: `1px solid ${cfg.color}44` }}
        >
          <div className="flex items-center gap-3">
            <span className="font-game" style={{ color: cfg.color, fontSize: '10px' }}>
              WHY THIS MATTERS
            </span>
            <span
              className="font-game px-2 py-0.5 rounded"
              style={{ color: cfg.color, fontSize: '8px', border: `1px solid ${cfg.color}` }}
            >
              {cfg.label}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          <p className="text-base leading-relaxed" style={{ color: '#F5F1E8', fontFamily: 'Inter, sans-serif' }}>
            {text}
          </p>
        </div>

        {/* CTA */}
        <div className="px-6 pb-5">
          <button
            onClick={onContinue}
            className="w-full py-3 rounded-lg font-game transition-all hover:scale-[1.01] active:scale-[0.99]"
            style={{
              background: cfg.color,
              color: '#0E0E1A',
              fontSize: '10px',
              boxShadow: `0 0 20px ${cfg.color}66`,
            }}
          >
            GOT IT →
          </button>
        </div>
      </div>
    </div>
  )
}
