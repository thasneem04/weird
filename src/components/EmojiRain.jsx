import { useMemo } from 'react'
import { randomFloat, randomInt } from '../utils/random'

const emojis = ['😂', '🌧', '🎉', '💀', '👀', '🤯', '🫠', '😈']

function EmojiRain({ active }) {
  const drops = useMemo(() => {
    return Array.from({ length: 18 }, (_, index) => ({
      id: `emoji-${index}`,
      left: `${randomInt(2, 96)}%`,
      delay: `${randomFloat(0, 1.4)}s`,
      duration: `${randomFloat(1.6, 3.1)}s`,
      emoji: emojis[index % emojis.length],
      size: `${randomInt(20, 42)}px`,
    }))
  }, [active])

  if (!active) {
    return null
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {drops.map((drop) => (
        <span
          key={drop.id}
          className="absolute top-[-10%] animate-emojiFall"
          style={{
            left: drop.left,
            animationDelay: drop.delay,
            animationDuration: drop.duration,
            fontSize: drop.size,
          }}
        >
          {drop.emoji}
        </span>
      ))}
    </div>
  )
}

export default EmojiRain
