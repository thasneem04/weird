import { useEffect, useState } from 'react'
import { randomInt } from '../utils/random'

function EscapingButton({ chaosMode, darkAttack, onMove }) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [attempts, setAttempts] = useState(0)

  useEffect(() => {
    setPosition({ x: 0, y: 0 })
    setAttempts(0)
  }, [chaosMode])

  const move = () => {
    const speed = Math.min(35 + attempts * 10, chaosMode ? 120 : 80)
    setPosition({
      x: randomInt(-speed, speed),
      y: randomInt(-speed, speed),
    })
    setAttempts((value) => value + 1)
    onMove?.()
  }

  return (
    <div className={`rounded-[1.75rem] border p-5 ${darkAttack ? 'border-white/10 bg-white/5' : 'border-slate-900/10 bg-black/5'}`}>
      <p className="text-xs uppercase tracking-[0.3em] text-amber-300/80">Escaping Button</p>
      <div className="flex min-h-[160px] items-center justify-center overflow-hidden">
        <button
          type="button"
          onMouseEnter={move}
          onFocus={move}
          onClick={move}
          className="rounded-full bg-white px-5 py-3 font-semibold text-slate-950 transition-transform duration-200"
          style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
        >
          Catch Me 😜
        </button>
      </div>
      <p className={`text-sm ${darkAttack ? 'text-slate-300/75' : 'text-slate-700'}`}>
        Escape speed: {attempts + 1}x panic
      </p>
    </div>
  )
}

export default EscapingButton
