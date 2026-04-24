import { createContext, useCallback, useMemo, useState } from 'react'

export const ChaosContext = createContext(null)

const modes = ['normal', 'chaos', 'insanity']

function ChaosProvider({ children }) {
  const [mode, setMode] = useState('chaos')
  const [globalTick, setGlobalTick] = useState(0)
  const [themeFlavor, setThemeFlavor] = useState('dark')
  const [timeScale, setTimeScale] = useState(1)
  const [layoutFlip, setLayoutFlip] = useState(false)
  const [screenShake, setScreenShake] = useState(false)
  const [gravityBurst, setGravityBurst] = useState(false)
  const [eventLog, setEventLog] = useState([])

  const intensity = mode === 'normal' ? 1 : mode === 'chaos' ? 2 : 3

  const cycleMode = useCallback(() => {
    setMode((current) => modes[(modes.indexOf(current) + 1) % modes.length])
  }, [])

  const triggerEvent = useCallback((type, payload = {}) => {
    setGlobalTick((value) => value + 1)
    setEventLog((previous) => [...previous.slice(-8), { id: Date.now(), type, payload }])

    if (type === 'shake') {
      setScreenShake(true)
      window.setTimeout(() => setScreenShake(false), payload.duration ?? 700)
    }

    if (type === 'flip') {
      setLayoutFlip(true)
      window.setTimeout(() => setLayoutFlip(false), payload.duration ?? 1400)
    }

    if (type === 'gravity') {
      setGravityBurst(true)
      window.setTimeout(() => setGravityBurst(false), payload.duration ?? 2400)
    }

    if (type === 'theme') {
      setThemeFlavor(payload.theme ?? 'neon')
    }

    if (type === 'timescale') {
      setTimeScale(payload.value ?? 1)
    }
  }, [])

  const resetChaos = useCallback(() => {
    setMode('normal')
    setThemeFlavor('dark')
    setTimeScale(1)
    setLayoutFlip(false)
    setScreenShake(false)
    setGravityBurst(false)
    setEventLog([])
  }, [])

  const value = useMemo(() => {
    return {
      mode,
      intensity,
      globalTick,
      themeFlavor,
      timeScale,
      layoutFlip,
      screenShake,
      gravityBurst,
      eventLog,
      cycleMode,
      triggerEvent,
      resetChaos,
      setThemeFlavor,
      setTimeScale,
    }
  }, [
    mode,
    intensity,
    globalTick,
    themeFlavor,
    timeScale,
    layoutFlip,
    screenShake,
    gravityBurst,
    eventLog,
    cycleMode,
    triggerEvent,
    resetChaos,
  ])

  return <ChaosContext.Provider value={value}>{children}</ChaosContext.Provider>
}

export default ChaosProvider
