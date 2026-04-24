import { useEffect, useMemo, useState } from 'react'
import { pickRandom } from '../utils/random'

const cursorModes = ['default', 'crosshair', 'grab', 'cell', 'zoom-in', 'pointer']

function CursorTrail({ chaosMode }) {
  const [points, setPoints] = useState([])
  const [cursor, setCursor] = useState(cursorModes[0])

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      return undefined
    }

    const handleMove = (event) => {
      const pushPoint = () => {
        const point = {
          id: `${Date.now()}-${Math.random()}`,
          x: event.clientX,
          y: event.clientY,
          size: chaosMode ? 10 + Math.random() * 20 : 8 + Math.random() * 12,
        }

        setPoints((previous) => [...previous.slice(-18), point])
      }

      if (chaosMode && Math.random() < 0.18) {
        window.setTimeout(pushPoint, 60)
        return
      }

      pushPoint()
    }

    window.addEventListener('pointermove', handleMove)
    return () => window.removeEventListener('pointermove', handleMove)
  }, [chaosMode])

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      return undefined
    }

    const cursorTimer = window.setInterval(() => {
      setCursor(pickRandom(cursorModes))
    }, chaosMode ? 1800 : 3200)

    const trimTimer = window.setInterval(() => {
      setPoints((previous) => previous.slice(1))
    }, chaosMode ? 40 : 75)

    return () => {
      window.clearInterval(cursorTimer)
      window.clearInterval(trimTimer)
    }
  }, [chaosMode])

  useEffect(() => {
    document.body.style.cursor = window.matchMedia('(pointer: coarse)').matches ? 'auto' : cursor
    return () => {
      document.body.style.cursor = window.matchMedia('(pointer: coarse)').matches ? 'auto' : 'default'
    }
  }, [cursor])

  const head = useMemo(() => points[points.length - 1], [points])

  return (
    <div className="pointer-events-none fixed inset-0 z-50 hidden md:block">
      {points.map((point, index) => (
        <span
          key={point.id}
          className="absolute rounded-full bg-cyan-300/70"
          style={{
            left: point.x - point.size / 2,
            top: point.y - point.size / 2,
            width: point.size,
            height: point.size,
            opacity: (index + 1) / points.length,
            transform: `scale(${(index + 1) / points.length})`,
            boxShadow: '0 0 18px rgba(34, 211, 238, 0.55)',
          }}
        />
      ))}
      {head ? (
        <span
          className="absolute rounded-full border border-white/70 bg-white/20"
          style={{
            left: head.x - 10,
            top: head.y - 10,
            width: 20,
            height: 20,
            boxShadow: '0 0 18px rgba(255,255,255,0.35)',
          }}
        />
      ) : null}
    </div>
  )
}

export default CursorTrail
