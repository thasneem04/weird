import { useEffect, useState } from 'react'
import useChaos from './useChaos'

function useGlitch() {
  const { intensity, mode, globalTick } = useChaos()
  const [glitching, setGlitching] = useState(false)

  useEffect(() => {
    if (mode === 'normal') {
      setGlitching(false)
      return undefined
    }

    const timer = window.setInterval(() => {
      setGlitching(true)
      window.setTimeout(() => setGlitching(false), mode === 'insanity' ? 900 : 500)
    }, intensity === 3 ? 3800 : 6200)

    return () => window.clearInterval(timer)
  }, [intensity, mode, globalTick])

  return glitching
}

export default useGlitch
