import { useMemo } from 'react'
import { randomFloat, randomInt } from '../utils/random'

const tokens = ['✦', '⚡', '∞', '◐', '?!', '🫠', '☄', '👀', '✺']

function FloatingDecor({ count, chaosMode, gravityMode }) {
  const items = useMemo(() => {
    return Array.from({ length: count }, (_, index) => ({
      id: `decor-${index}`,
      token: tokens[index % tokens.length],
      left: `${randomInt(1, 96)}%`,
      top: `${randomInt(2, 82)}%`,
      duration: `${randomFloat(8, chaosMode ? 14 : 20)}s`,
      delay: `${randomFloat(0, 4)}s`,
      size: `${randomInt(18, chaosMode ? 48 : 32)}px`,
      opacity: randomFloat(0.12, 0.38),
    }))
  }, [chaosMode, count, gravityMode])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((item) => (
        <span
          key={item.id}
          className={`absolute select-none ${gravityMode ? 'animate-gravityDrop' : 'animate-drift'}`}
          style={{
            left: item.left,
            top: item.top,
            animationDuration: item.duration,
            animationDelay: item.delay,
            fontSize: item.size,
            opacity: item.opacity,
          }}
        >
          {item.token}
        </span>
      ))}
    </div>
  )
}

export default FloatingDecor
