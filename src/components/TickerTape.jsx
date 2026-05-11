import { TICKER_ITEMS } from '../data/clients'

export default function TickerTape() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]
  const text = items.join('  •  ')
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 overflow-hidden"
      style={{ background: '#0E0E1A', borderTop: '1px solid #FFB800' }}
    >
      <div className="py-1 px-0 overflow-hidden">
        <div className="ticker-track text-xs font-mono" style={{ color: '#FFB800', opacity: 0.85 }}>
          {text}&nbsp;&nbsp;•&nbsp;&nbsp;{text}
        </div>
      </div>
    </div>
  )
}
