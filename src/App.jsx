import { useState } from 'react'
import { useGameState } from './hooks/useGameState'
import StartScreen from './screens/StartScreen'
import LoadoutScreen from './screens/LoadoutScreen'
import ClientSelectScreen from './screens/ClientSelectScreen'
import ChapterScreen from './screens/ChapterScreen'
import RenewalWonScreen from './screens/RenewalWonScreen'
import ChurnScreen from './screens/ChurnScreen'
import EndOfRunScreen from './screens/EndOfRunScreen'
import GameOverScreen from './screens/GameOverScreen'
import PowerUpAnimation from './components/PowerUpAnimation'

function SettingsPanel({ settings, dispatch, onClose }) {
  return (
    <div
      className="fixed inset-0 z-[500] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.8)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm mx-4 rounded-xl overflow-hidden"
        style={{ background: '#1B2845', border: '1px solid #FFB80066' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid #FFB80022' }}>
          <span className="font-game" style={{ color: '#FFB800', fontSize: '10px' }}>⚙ SETTINGS</span>
          <button onClick={onClose} className="text-xl opacity-60 hover:opacity-100">×</button>
        </div>
        <div className="px-6 py-4 space-y-4">
          <ToggleRow
            label="Sound Effects"
            value={settings.soundOn}
            onToggle={() => dispatch({ type: 'TOGGLE_SOUND' })}
          />
          <ToggleRow
            label="Scanlines (CRT Effect)"
            value={settings.scanlinesOn}
            onToggle={() => dispatch({ type: 'TOGGLE_SCANLINES' })}
          />
          <ToggleRow
            label="Reduce Motion"
            value={settings.reduceMotion}
            onToggle={() => dispatch({ type: 'TOGGLE_MOTION' })}
          />
        </div>
      </div>
    </div>
  )
}

function ToggleRow({ label, value, onToggle }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm" style={{ color: '#F5F1E8' }}>{label}</span>
      <button
        onClick={onToggle}
        className="w-12 h-6 rounded-full transition-all relative"
        style={{
          background: value ? '#FFB800' : 'rgba(255,255,255,0.2)',
          boxShadow: value ? '0 0 10px #FFB80066' : 'none',
        }}
      >
        <span
          className="absolute top-0.5 bottom-0.5 w-5 rounded-full bg-white transition-all"
          style={{ left: value ? 'calc(100% - 22px)' : '2px' }}
        />
      </button>
    </div>
  )
}

export default function App() {
  const { state, dispatch } = useGameState()
  const [showSettings, setShowSettings] = useState(false)

  const { screen, settings, showPowerUpAnimation, currentClientId } = state

  const renderScreen = () => {
    switch (screen) {
      case 'start':
        return <StartScreen dispatch={dispatch} settings={settings} onSettings={() => setShowSettings(true)} />
      case 'loadout':
        return <LoadoutScreen state={state} dispatch={dispatch} />
      case 'client_select':
        return <ClientSelectScreen state={state} dispatch={dispatch} />
      case 'chapter':
        return <ChapterScreen state={state} dispatch={dispatch} />
      case 'renewal_won':
        return <RenewalWonScreen state={state} dispatch={dispatch} />
      case 'churned':
        return <ChurnScreen state={state} dispatch={dispatch} />
      case 'end_of_run':
        return <EndOfRunScreen state={state} dispatch={dispatch} />
      case 'game_over':
        return <GameOverScreen state={state} dispatch={dispatch} />
      default:
        return <StartScreen dispatch={dispatch} settings={settings} onSettings={() => setShowSettings(true)} />
    }
  }

  return (
    <div className={settings.scanlinesOn ? 'scanlines-on' : ''}>
      <div className="crt-vignette" />
      {renderScreen()}
      {showSettings && (
        <SettingsPanel settings={settings} dispatch={dispatch} onClose={() => setShowSettings(false)} />
      )}
      {showPowerUpAnimation && (
        <PowerUpAnimation
          powerUpId={showPowerUpAnimation}
          clientId={currentClientId}
          onDismiss={() => dispatch({ type: 'DISMISS_POWERUP_ANIMATION' })}
          reduceMotion={settings.reduceMotion}
          soundOn={settings.soundOn}
        />
      )}
    </div>
  )
}
