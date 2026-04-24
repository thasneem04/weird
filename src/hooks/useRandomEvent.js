import { useEffect } from 'react'
import useChaos from './useChaos'
import { randomFloat } from '../utils/random'

function useRandomEvent(handlers) {
  const { mode, intensity, triggerEvent, setThemeFlavor, setTimeScale } = useChaos()

  useEffect(() => {
    if (mode === 'normal' && !handlers.allowNormal) {
      return undefined
    }

    const interval = intensity === 1 ? 9800 : intensity === 2 ? 6800 : 4600
    const timer = window.setInterval(() => {
      const roll = Math.random()

      if (roll < 0.16) {
        handlers.onPopup?.()
      } else if (roll < 0.28) {
        triggerEvent('shake')
        handlers.onShake?.()
      } else if (roll < 0.4) {
        handlers.onEmojiRain?.()
      } else if (roll < 0.52) {
        handlers.onFreeze?.()
      } else if (roll < 0.64) {
        triggerEvent('gravity')
        handlers.onGravity?.()
      } else if (roll < 0.78) {
        triggerEvent('flip')
        handlers.onFlip?.()
      } else if (roll < 0.9) {
        const nextTheme = ['dark', 'light', 'neon'][Math.floor(Math.random() * 3)]
        setThemeFlavor(nextTheme)
        handlers.onThemeFlip?.(nextTheme)
      } else {
        const speed = randomFloat(0.7, intensity === 3 ? 1.8 : 1.35)
        setTimeScale(speed)
        triggerEvent('timescale', { value: speed })
        handlers.onTimeWarp?.(speed)
      }
    }, interval)

    return () => window.clearInterval(timer)
  }, [handlers, intensity, mode, setThemeFlavor, setTimeScale, triggerEvent])
}

export default useRandomEvent
