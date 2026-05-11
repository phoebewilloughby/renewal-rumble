import { useState, useEffect, useCallback } from 'react'
import HUD from '../components/HUD'
import CoachingModal from '../components/CoachingModal'
import VibesMeter from '../components/VibesMeter'
import TickerTape from '../components/TickerTape'
import { clients } from '../data/clients'
import { useAudio } from '../hooks/useAudio'
import latticeScenarios from '../data/scenarios/lattice'
import nimbusScenarios from '../data/scenarios/nimbus'
import apexScenarios from '../data/scenarios/apex'
import quantumScenarios from '../data/scenarios/quantum'
import heritageScenarios from '../data/scenarios/heritage'

const ALL_SCENARIOS = {
  lattice: latticeScenarios,
  nimbus: nimbusScenarios,
  apex: apexScenarios,
  quantum: quantumScenarios,
  heritage: heritageScenarios,
}

const CHAPTER_NAMES = {
  1: 'ONBOARDING',
  2: 'PRE-EVENT PREP',
  3: 'EVENT DAY',
  4: 'POST-EVENT FOLLOW-UP',
  5: 'RENEWAL CALL',
}

const CHAPTER_SUBTITLES = {
  1: 'First impressions count. Build trust, spot signals.',
  2: 'Quality over quantity. Set them up to win.',
  3: 'Live. Move fast. Fix problems before they know they exist.',
  4: "The follow-up window is closing. Don't let momentum die.",
  5: 'BOSS BATTLE — Close the deal or lose the client.',
}

const ANSWER_COLORS = {
  optimal: '#00FF88',
  acceptable: '#FFB800',
  suboptimal: '#FF3D8B',
  trap: '#FF2A4D',
}

const SOUND_MAP = {
  optimal: 'correct',
  acceptable: 'acceptable',
  suboptimal: 'wrong',
  trap: 'trap',
}

export default function ChapterScreen({ state, dispatch }) {
  const {
    currentClientId, currentChapter, currentScenarioIndex,
    showCoaching, coachingText, coachingAnswerType, settings,
    powerUps, shakeScreen, combo,
  } = state

  const { play } = useAudio(settings.soundOn)

  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [shuffledAnswers, setShuffledAnswers] = useState([])
  const [eliminatedIndexes, setEliminatedIndexes] = useState([])
  const [revealedOptimal, setRevealedOptimal] = useState(null)
  const [joePending, setJoePending] = useState(false)
  const [kristanPending, setKristanPending] = useState(false)
  const [countdown, setCountdown] = useState(null)
  const [countdownActive, setCountdownActive] = useState(false)

  const isBoss = currentChapter === 5
  const clientMeta = clients.find(c => c.id === currentClientId)
  const scenarios = ALL_SCENARIOS[currentClientId] || []
  const chapterScenarios = scenarios.filter(s => s.chapter === currentChapter)
  const scenario = chapterScenarios[currentScenarioIndex]
  const clientState = state.clients.find(c => c.id === currentClientId)

  // Countdown timer for Chapter 3
  useEffect(() => {
    if (currentChapter === 3 && !settings.reduceMotion) {
      setCountdown(90)
      setCountdownActive(true)
    } else {
      setCountdownActive(false)
      setCountdown(null)
    }
  }, [currentChapter, currentScenarioIndex])

  useEffect(() => {
    if (!countdownActive || countdown === null) return
    if (showCoaching) return
    if (countdown <= 0) return
    const t = setTimeout(() => setCountdown(c => c !== null ? c - 1 : null), 1000)
    return () => clearTimeout(t)
  }, [countdown, countdownActive, showCoaching])

  // Shuffle answers + reset UI state on each new scenario
  useEffect(() => {
    if (!scenario?.answers) return
    setSelectedAnswer(null)
    setEliminatedIndexes([])
    setRevealedOptimal(null)
    setJoePending(false)
    setKristanPending(false)
    const arr = [...scenario.answers]
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
    }
    setShuffledAnswers(arr)
  }, [scenario?.id])

  const displayAnswers = shuffledAnswers.length > 0 ? shuffledAnswers : (scenario?.answers || [])

  // Keyboard shortcuts
  const handleKeyDown = useCallback((e) => {
    if (showCoaching) {
      if (e.key === 'Enter' || e.key === ' ') handleContinue()
      return
    }
    if (selectedAnswer !== null) return
    if (['1','2','3','4'].includes(e.key)) {
      const idx = parseInt(e.key) - 1
      if (shuffledAnswers[idx] && !eliminatedIndexes.includes(idx)) {
        handleAnswer(idx)
      }
    }
  }, [showCoaching, selectedAnswer, shuffledAnswers, eliminatedIndexes])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const handlePowerUp = (id) => {
    if (id === 'helen') {
      dispatch({ type: 'USE_HELEN' })
    } else if (id === 'joe') {
      if (powerUps.joeUsed || powerUps.phoneCalls <= 0) return
      const sorted = displayAnswers
        .map((a, i) => ({ i, delta: a.probabilityDelta }))
        .sort((a, b) => a.delta - b.delta)
      const toEliminate = sorted.slice(0, 2).map(s => s.i)
      setEliminatedIndexes(toEliminate)
      setJoePending(true)
      dispatch({ type: 'USE_JOE' })
    } else if (id === 'kristan') {
      if (powerUps.kristanUsed || powerUps.phoneCalls <= 0) return
      const optimalIdx = displayAnswers.findIndex(a => a.type === 'optimal')
      setRevealedOptimal(optimalIdx)
      setKristanPending(true)
      dispatch({ type: 'USE_KRISTAN' })
    } else if (id === 'exec') {
      if (powerUps.execSponsorUsed) return
      if (powerUps.execSponsorChosen === 'tim' && isBoss) {
        dispatch({ type: 'USE_EXEC_SPONSOR' })
        setTimeout(() => dispatch({ type: 'TIM_MULTIYR_WIN' }), 2500)
      } else {
        dispatch({ type: 'USE_EXEC_SPONSOR' })
      }
    } else if (id === 'kaitlin') {
      if (powerUps.bigGunsUsed || state.kaitlinUsedThisSession) return
      dispatch({ type: 'USE_KAITLIN' })
    }
  }

  const handleAnswer = (idx) => {
    if (selectedAnswer !== null) return
    if (eliminatedIndexes.includes(idx)) return
    const answer = displayAnswers[idx]
    setSelectedAnswer(idx)

    play(SOUND_MAP[answer.type] || 'wrong')
    if (answer.type === 'optimal' && combo >= 2) play('combo')

    const isHiddenTrait = scenario.optionalHook && checkHiddenTrait(scenario, clientMeta)

    dispatch({
      type: 'ANSWER_SUBMITTED',
      payload: {
        delta: answer.probabilityDelta,
        type: answer.type,
        coaching: answer.coaching,
        isHiddenTrait,
      },
    })
  }

  const handleContinue = () => {
    if (!showCoaching) return

    const prob = clientState?.renewalProbability ?? 0

    if (prob <= 0) {
      dispatch({ type: 'CLIENT_CHURNED' })
      return
    }

    if (currentScenarioIndex >= chapterScenarios.length - 1) {
      if (currentChapter === 5) {
        if (prob > 50) {
          dispatch({ type: 'CLIENT_RENEWED' })
        } else {
          dispatch({ type: 'CLIENT_CHURNED' })
        }
      } else {
        dispatch({ type: 'COMPLETE_CHAPTER' })
        dispatch({ type: 'NEXT_SCENARIO' })
      }
    } else {
      dispatch({ type: 'NEXT_SCENARIO' })
      dispatch({ type: 'DISMISS_COACHING' })
    }
  }

  if (!scenario) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ paddingTop: '70px' }}>
        <div className="text-center opacity-60">
          <p>Loading scenarios...</p>
        </div>
      </div>
    )
  }

  const stage = isBoss ? scenario.stage : null
  const stageLabels = ['OPENING', 'RECEIPTS', 'OBJECTION HANDLING', 'THE CLOSE']

  return (
    <div
      className={`min-h-screen pb-12 ${shakeScreen && !settings.reduceMotion ? 'shake' : ''}`}
      style={{
        background: isBoss
          ? `linear-gradient(135deg, #1a0a14 0%, #2a0a1a 50%, #0E0E1A 100%)`
          : 'linear-gradient(135deg, #0E0E1A 0%, #1B2845 60%, #0E0E1A 100%)',
        paddingTop: '70px',
      }}
    >
      <HUD
        state={state}
        onPowerUp={handlePowerUp}
        chapter={currentChapter}
        isBoss={isBoss}
      />

      <div className="max-w-2xl mx-auto px-4 pt-6">

        {/* Chapter banner */}
        <div
          className="mb-4 px-4 py-2 rounded-lg text-center"
          style={{
            background: isBoss ? 'rgba(255,42,77,0.1)' : 'rgba(255,184,0,0.08)',
            border: `1px solid ${isBoss ? '#FF2A4D' : '#FFB800'}44`,
          }}
        >
          <div
            className="font-game"
            style={{
              color: isBoss ? '#FF2A4D' : '#FFB800',
              fontSize: isBoss ? '11px' : '9px',
              letterSpacing: '0.15em',
            }}
          >
            {isBoss ? '👾 BOSS BATTLE — ' : ''}CHAPTER {currentChapter}: {CHAPTER_NAMES[currentChapter]}
          </div>
          {isBoss && stage && (
            <div className="mt-1 flex items-center justify-center gap-2">
              {stageLabels.map((s, i) => (
                <span
                  key={s}
                  className="font-game text-xs px-2 py-0.5 rounded"
                  style={{
                    fontSize: '7px',
                    background: s === stage ? 'rgba(255,42,77,0.3)' : 'transparent',
                    color: s === stage ? '#FF2A4D' : 'rgba(255,255,255,0.3)',
                    border: `1px solid ${s === stage ? '#FF2A4D' : 'transparent'}`,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          )}
          {!isBoss && (
            <div className="text-xs mt-1 opacity-50">{CHAPTER_SUBTITLES[currentChapter]}</div>
          )}
        </div>

        {/* Countdown for Ch3 */}
        {currentChapter === 3 && countdown !== null && (
          <div
            className="text-right mb-2"
            style={{ color: countdown < 20 ? '#FF2A4D' : '#FFB800', fontFamily: 'JetBrains Mono' }}
          >
            <span className="font-game text-xs">⏱ {countdown}s</span>
          </div>
        )}

        {/* Client info row */}
        <div
          className="flex items-center gap-3 mb-4 p-3 rounded-lg"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <span style={{ fontSize: isBoss ? '32px' : '24px' }}>{clientMeta?.emoji}</span>
          <div className="flex-1">
            <div className="font-bold" style={{ color: clientMeta?.themeLight }}>{clientMeta?.name}</div>
            <div className="text-xs opacity-60">{clientMeta?.principal} · {clientMeta?.aum}</div>
          </div>
          <div className="w-40">
            <VibesMeter
              probability={clientState?.renewalProbability ?? 0}
              delta={state.lastProbabilityDelta ?? 0}
              large
            />
          </div>
        </div>

        {/* Scenario */}
        <div
          className="mb-6 p-5 rounded-xl"
          style={{
            background: '#1B2845',
            border: `2px solid ${isBoss ? '#FF2A4D44' : clientMeta?.theme + '44'}`,
            boxShadow: isBoss ? '0 0 30px rgba(255,42,77,0.1)' : `0 0 20px ${clientMeta?.theme}11`,
          }}
        >
          {scenario.setup && (
            <div
              className="text-xs mb-3 pb-3 opacity-60 leading-relaxed"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', fontFamily: 'Inter' }}
            >
              {scenario.setup}
            </div>
          )}
          <p
            className="text-base leading-relaxed font-medium"
            style={{ color: '#F5F1E8', fontFamily: 'Inter' }}
          >
            {scenario.questionText}
          </p>
        </div>

        {/* Answers */}
        <div className="space-y-3 mb-6">
          {displayAnswers.map((answer, idx) => {
            const isEliminated = eliminatedIndexes.includes(idx)
            const isSelected = selectedAnswer === idx
            const isOptimalHint = revealedOptimal === idx
            const isRevealed = selectedAnswer !== null
            const color = isRevealed
              ? ANSWER_COLORS[answer.type]
              : isOptimalHint
              ? '#FFB800'
              : '#F5F1E8'

            return (
              <button
                key={idx}
                onClick={() => !isEliminated && selectedAnswer === null && handleAnswer(idx)}
                disabled={isEliminated || selectedAnswer !== null}
                className="answer-btn w-full text-left px-5 py-4 rounded-xl transition-all relative overflow-hidden"
                style={{
                  background: isEliminated
                    ? 'rgba(255,255,255,0.02)'
                    : isSelected
                    ? `${ANSWER_COLORS[answer.type]}22`
                    : isOptimalHint
                    ? 'rgba(255,184,0,0.1)'
                    : 'rgba(255,255,255,0.05)',
                  border: `2px solid ${
                    isEliminated ? 'rgba(255,255,255,0.05)'
                    : isSelected ? ANSWER_COLORS[answer.type]
                    : isOptimalHint ? '#FFB800'
                    : 'rgba(255,255,255,0.12)'
                  }`,
                  opacity: isEliminated ? 0.2 : 1,
                  cursor: isEliminated || selectedAnswer !== null ? 'default' : 'pointer',
                  boxShadow: isSelected ? `0 0 20px ${ANSWER_COLORS[answer.type]}44` : 'none',
                }}
              >
                {isEliminated && (
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: 'rgba(110,198,255,0.05)' }}
                  >
                    <span className="font-game text-xs" style={{ color: '#6EC6FF' }}>ELIMINATED ❄️</span>
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <span
                    className="font-game flex-shrink-0 w-6 h-6 flex items-center justify-center rounded"
                    style={{
                      background: isRevealed ? `${color}22` : 'rgba(255,255,255,0.08)',
                      color: isRevealed ? color : '#F5F1E8',
                      fontSize: '9px',
                      border: `1px solid ${isRevealed ? color : 'transparent'}`,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span
                    className="text-sm leading-relaxed"
                    style={{ color: isRevealed ? color : isOptimalHint ? '#FFB800' : '#F5F1E8', fontFamily: 'Inter' }}
                  >
                    {answer.label}
                  </span>
                </div>
                {isOptimalHint && (
                  <div
                    className="mt-2 text-xs font-game"
                    style={{ color: '#FFB800', fontSize: '7px' }}
                  >
                    ★ KRISTAN'S PICK
                  </div>
                )}
              </button>
            )
          })}
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between text-xs opacity-40 mb-2">
          <span>Scenario {currentScenarioIndex + 1} of {chapterScenarios.length}</span>
          <span>Chapter {currentChapter} of 5</span>
        </div>
        <div
          className="w-full rounded-full overflow-hidden"
          style={{ height: '3px', background: 'rgba(255,255,255,0.1)' }}
        >
          <div
            style={{
              width: `${((currentScenarioIndex) / chapterScenarios.length) * 100}%`,
              height: '100%',
              background: clientMeta?.theme || '#FFB800',
              transition: 'width 0.5s ease',
            }}
          />
        </div>
      </div>

      <TickerTape />

      <CoachingModal
        show={showCoaching}
        type={coachingAnswerType}
        text={coachingText}
        onContinue={handleContinue}
        reduceMotion={settings.reduceMotion}
      />
    </div>
  )
}

function checkHiddenTrait(scenario, clientMeta) {
  return !!(scenario.optionalHook && clientMeta?.hiddenTrait === scenario.optionalHook)
}
