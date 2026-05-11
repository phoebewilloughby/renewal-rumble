import { useReducer, useEffect } from 'react'
import { clients } from '../data/clients'

const KAITLIN_KEY = 'renewal_rumble_kaitlin_used'
const LEADERBOARD_KEY = 'renewal_rumble_leaderboard'

export function getInitialState(execSponsorChoice = 'tim') {
  const kaitlinUsed = localStorage.getItem(KAITLIN_KEY) === 'true'
  return {
    screen: 'start',
    lives: 3,
    totalPoints: 0,
    combo: 0,
    comboMax: 0,
    currentClientId: null,
    currentChapter: 1,
    currentScenarioIndex: 0,
    clients: clients.map(c => ({
      id: c.id,
      renewalProbability: c.startingProbability,
      status: 'pending',
      chaptersCompleted: [],
      perfectChapters: [],
      scenariosAnswered: 0,
      chapterWrongs: 0,
      hiddenTraitUnlocked: false,
    })),
    powerUps: {
      phoneCalls: 3,
      helenUsed: false,
      joeUsed: false,
      kristanUsed: false,
      execSponsorChosen: execSponsorChoice,
      execSponsorUsed: false,
      bigGunsUsed: kaitlinUsed,
    },
    kaitlinUsedThisSession: kaitlinUsed,
    settings: {
      soundOn: true,
      scanlinesOn: true,
      reduceMotion: false,
    },
    lastAnswerType: null,
    lastProbabilityDelta: 0,
    showCoaching: false,
    coachingText: '',
    coachingAnswerType: null,
    showPowerUpAnimation: null,
    shakeScreen: false,
    runComplete: false,
    renewedCount: 0,
    churnedCount: 0,
    execSponsorChosen: execSponsorChoice,
  }
}

function gameReducer(state, action) {
  switch (action.type) {

    case 'GO_TO_LOADOUT':
      return { ...state, screen: 'loadout' }

    case 'SET_EXEC_SPONSOR':
      return {
        ...state,
        execSponsorChosen: action.payload,
        powerUps: { ...state.powerUps, execSponsorChosen: action.payload },
      }

    case 'START_RUN':
      return { ...state, screen: 'client_select' }

    case 'SELECT_CLIENT': {
      const clientId = action.payload
      return {
        ...state,
        currentClientId: clientId,
        currentChapter: 1,
        currentScenarioIndex: 0,
        screen: 'chapter',
        lastAnswerType: null,
        lastProbabilityDelta: 0,
        showCoaching: false,
      }
    }

    case 'ANSWER_SUBMITTED': {
      const { delta, type, coaching, isHiddenTrait } = action.payload
      const clientIdx = state.clients.findIndex(c => c.id === state.currentClientId)
      const client = state.clients[clientIdx]
      let newProb = Math.max(0, Math.min(100, client.renewalProbability + delta))
      let newCombo = type === 'optimal' ? state.combo + 1 : 0
      let newComboMax = Math.max(state.comboMax, newCombo)
      let comboBonus = 0
      if (type === 'optimal' && newCombo >= 3) {
        comboBonus = 25
      }

      const newClients = [...state.clients]
      newClients[clientIdx] = {
        ...client,
        renewalProbability: newProb,
        scenariosAnswered: client.scenariosAnswered + 1,
        chapterWrongs: type === 'optimal' ? client.chapterWrongs : client.chapterWrongs + 1,
        hiddenTraitUnlocked: isHiddenTrait ? true : client.hiddenTraitUnlocked,
      }

      let newPoints = state.totalPoints + comboBonus

      return {
        ...state,
        clients: newClients,
        combo: newCombo,
        comboMax: newComboMax,
        totalPoints: newPoints,
        lastAnswerType: type,
        lastProbabilityDelta: delta,
        showCoaching: true,
        coachingText: coaching,
        coachingAnswerType: type,
        shakeScreen: type === 'trap' || type === 'suboptimal',
      }
    }

    case 'DISMISS_COACHING': {
      return { ...state, showCoaching: false, shakeScreen: false }
    }

    case 'NEXT_SCENARIO': {
      return {
        ...state,
        currentScenarioIndex: state.currentScenarioIndex + 1,
        showCoaching: false,
        shakeScreen: false,
      }
    }

    case 'COMPLETE_CHAPTER': {
      const clientIdx = state.clients.findIndex(c => c.id === state.currentClientId)
      const client = state.clients[clientIdx]
      const isPerfect = client.chapterWrongs === 0
      const perfBonus = isPerfect ? 50 : 0
      const newClients = [...state.clients]
      newClients[clientIdx] = {
        ...client,
        chaptersCompleted: [...client.chaptersCompleted, state.currentChapter],
        perfectChapters: isPerfect
          ? [...(client.perfectChapters || []), state.currentChapter]
          : client.perfectChapters || [],
        chapterWrongs: 0,
      }
      const nextChapter = state.currentChapter + 1
      if (nextChapter > 5) {
        return {
          ...state,
          clients: newClients,
          totalPoints: state.totalPoints + perfBonus,
          screen: 'chapter',
          currentChapter: 5,
        }
      }
      return {
        ...state,
        clients: newClients,
        totalPoints: state.totalPoints + perfBonus,
        currentChapter: nextChapter,
        currentScenarioIndex: 0,
        showCoaching: false,
      }
    }

    case 'CLIENT_RENEWED': {
      const clientIdx = state.clients.findIndex(c => c.id === state.currentClientId)
      const client = state.clients[clientIdx]
      const isMultiYear = action.payload?.multiYear
      const basePoints = isMultiYear ? 250 : 100
      const isPerfectRun = state.clients.every(
        (c, i) => i === clientIdx || c.status === 'renewed'
      )
      const runBonus = isPerfectRun ? 500 : 0
      const newClients = [...state.clients]
      newClients[clientIdx] = { ...client, status: 'renewed' }
      const renewedCount = newClients.filter(c => c.status === 'renewed').length
      const churnedCount = newClients.filter(c => c.status === 'churned').length
      const allDone = renewedCount + churnedCount === clients.length
      return {
        ...state,
        clients: newClients,
        totalPoints: state.totalPoints + basePoints + runBonus,
        screen: 'renewal_won',
        renewedCount,
        churnedCount,
        runComplete: allDone,
      }
    }

    case 'CLIENT_CHURNED': {
      const clientIdx = state.clients.findIndex(c => c.id === state.currentClientId)
      const newClients = [...state.clients]
      newClients[clientIdx] = { ...newClients[clientIdx], status: 'churned' }
      const newLives = state.lives - 1
      const renewedCount = newClients.filter(c => c.status === 'renewed').length
      const churnedCount = newClients.filter(c => c.status === 'churned').length
      const allDone = renewedCount + churnedCount === clients.length
      return {
        ...state,
        clients: newClients,
        lives: newLives,
        screen: newLives <= 0 ? 'game_over' : 'churned',
        renewedCount,
        churnedCount,
        runComplete: allDone,
        shakeScreen: true,
      }
    }

    case 'CONTINUE_AFTER_CHURN':
      return {
        ...state,
        screen: 'client_select',
        currentClientId: null,
        shakeScreen: false,
      }

    case 'USE_HELEN': {
      const clientIdx = state.clients.findIndex(c => c.id === state.currentClientId)
      const client = state.clients[clientIdx]
      const newProb = Math.max(client.renewalProbability, 60)
      const newClients = [...state.clients]
      newClients[clientIdx] = { ...client, renewalProbability: newProb }
      return {
        ...state,
        clients: newClients,
        powerUps: {
          ...state.powerUps,
          phoneCalls: state.powerUps.phoneCalls - 1,
          helenUsed: true,
        },
        showPowerUpAnimation: 'helen',
      }
    }

    case 'USE_JOE':
      return {
        ...state,
        powerUps: {
          ...state.powerUps,
          phoneCalls: state.powerUps.phoneCalls - 1,
          joeUsed: true,
        },
        showPowerUpAnimation: 'joe',
      }

    case 'USE_KRISTAN':
      return {
        ...state,
        powerUps: {
          ...state.powerUps,
          phoneCalls: state.powerUps.phoneCalls - 1,
          kristanUsed: true,
        },
        showPowerUpAnimation: 'kristan',
      }

    case 'USE_EXEC_SPONSOR': {
      const sponsorId = state.powerUps.execSponsorChosen
      if (sponsorId === 'connor') {
        const clientIdx = state.clients.findIndex(c => c.id === state.currentClientId)
        const client = state.clients[clientIdx]
        const newProb = Math.min(100, client.renewalProbability + 30)
        const newClients = [...state.clients]
        newClients[clientIdx] = { ...client, renewalProbability: newProb }
        return {
          ...state,
          clients: newClients,
          powerUps: { ...state.powerUps, execSponsorUsed: true },
          showPowerUpAnimation: 'connor',
        }
      }
      // Tim: handled in game logic as multi-year lock — just show animation
      return {
        ...state,
        powerUps: { ...state.powerUps, execSponsorUsed: true },
        showPowerUpAnimation: 'tim',
      }
    }

    case 'USE_KAITLIN': {
      const clientIdx = state.clients.findIndex(c => c.id === state.currentClientId)
      const client = state.clients[clientIdx]
      const newClients = [...state.clients]
      newClients[clientIdx] = { ...client, renewalProbability: 100, status: 'pending' }
      const newLives = state.lives < 3 ? state.lives + 1 : state.lives
      localStorage.setItem(KAITLIN_KEY, 'true')
      return {
        ...state,
        clients: newClients,
        lives: newLives,
        powerUps: { ...state.powerUps, bigGunsUsed: true },
        kaitlinUsedThisSession: true,
        showPowerUpAnimation: 'kaitlin',
      }
    }

    case 'KAITLIN_REVERSE_CHURN': {
      const clientIdx = state.clients.findIndex(c => c.id === state.currentClientId)
      const client = state.clients[clientIdx]
      const newClients = [...state.clients]
      newClients[clientIdx] = { ...client, renewalProbability: 100, status: 'renewed' }
      const newLives = Math.min(3, state.lives + 1)
      const renewedCount = newClients.filter(c => c.status === 'renewed').length
      const churnedCount = newClients.filter(c => c.status === 'churned').length
      const allDone = renewedCount + churnedCount === clients.length
      localStorage.setItem(KAITLIN_KEY, 'true')
      return {
        ...state,
        clients: newClients,
        lives: newLives,
        totalPoints: state.totalPoints + 100,
        powerUps: { ...state.powerUps, bigGunsUsed: true },
        kaitlinUsedThisSession: true,
        showPowerUpAnimation: 'kaitlin',
        screen: 'renewal_won',
        renewedCount,
        churnedCount,
        runComplete: allDone,
        shakeScreen: false,
        timMultiYear: false,
      }
    }

    case 'DISMISS_POWERUP_ANIMATION':
      return { ...state, showPowerUpAnimation: null }

    case 'TIM_MULTIYR_WIN': {
      const clientIdx = state.clients.findIndex(c => c.id === state.currentClientId)
      const newClients = [...state.clients]
      newClients[clientIdx] = { ...newClients[clientIdx], status: 'renewed', renewalProbability: 100 }
      const renewedCount = newClients.filter(c => c.status === 'renewed').length
      return {
        ...state,
        clients: newClients,
        totalPoints: state.totalPoints + 250,
        screen: 'renewal_won',
        renewedCount,
        timMultiYear: true,
      }
    }

    case 'TOGGLE_SOUND':
      return { ...state, settings: { ...state.settings, soundOn: !state.settings.soundOn } }

    case 'TOGGLE_SCANLINES':
      return { ...state, settings: { ...state.settings, scanlinesOn: !state.settings.scanlinesOn } }

    case 'TOGGLE_MOTION':
      return { ...state, settings: { ...state.settings, reduceMotion: !state.settings.reduceMotion } }

    case 'GO_HOME':
      return { ...getInitialState(state.powerUps.execSponsorChosen), screen: 'start' }

    case 'NEXT_RUN': {
      const kaitlinUsed = state.kaitlinUsedThisSession
      return {
        ...getInitialState(state.powerUps.execSponsorChosen),
        kaitlinUsedThisSession: kaitlinUsed,
        powerUps: {
          ...getInitialState(state.powerUps.execSponsorChosen).powerUps,
          bigGunsUsed: kaitlinUsed,
        },
        screen: 'loadout',
        settings: state.settings,
      }
    }

    case 'END_RUN':
      return { ...state, screen: 'end_of_run' }

    default:
      return state
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, null, () => getInitialState('tim'))

  return { state, dispatch }
}

export function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem(LEADERBOARD_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveScore(entry) {
  const board = getLeaderboard()
  board.push({ ...entry, date: new Date().toLocaleDateString() })
  board.sort((a, b) => b.score - a.score)
  const top10 = board.slice(0, 10)
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(top10))
  return top10
}

export function resetLeaderboard() {
  localStorage.removeItem(LEADERBOARD_KEY)
}
