import { useEffect, useState } from 'react'
import { randomInt } from '../utils/random'

function TeleportDeck({ cards, chaosMode, darkAttack, gravityMode, burstKey, onActivate }) {
  const [positions, setPositions] = useState(() =>
    cards.map((_, index) => ({
      x: (index % 2) * 18,
      y: Math.floor(index / 2) * 14,
    })),
  )

  const teleport = () => {
    setPositions(
      cards.map(() => ({
        x: randomInt(-6, chaosMode ? 18 : 8),
        y: randomInt(-4, chaosMode ? 18 : 10),
      })),
    )
  }

  useEffect(() => {
    const timer = window.setInterval(teleport, chaosMode ? 3200 : 6000)
    return () => window.clearInterval(timer)
  }, [chaosMode, cards])

  useEffect(() => {
    teleport()
  }, [burstKey])

  return (
    <div className={`rounded-[1.75rem] border p-5 ${darkAttack ? 'border-white/10 bg-white/5' : 'border-slate-900/10 bg-black/5'}`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-300/80">Teleport UI</p>
        <button
          type="button"
          onClick={teleport}
          className="rounded-full border border-white/10 px-3 py-2 text-xs transition hover:bg-white/10"
        >
          Manual Teleport
        </button>
      </div>
      <div className="relative min-h-[280px] overflow-hidden rounded-[1.6rem] border border-dashed border-white/10 p-2">
        {cards.map((card, index) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onActivate?.(card.effect)}
            className={`absolute w-[calc(50%-0.75rem)] rounded-[1.4rem] border p-4 text-left transition-all duration-700 ${
              gravityMode ? 'translate-y-24 opacity-80' : ''
            } ${darkAttack ? 'border-white/10 bg-slate-900/60' : 'border-slate-900/10 bg-white/80'}`}
            style={{
              left: `${positions[index].x}%`,
              top: `${positions[index].y}%`,
              width: 'calc(50% - 0.75rem)',
            }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/75">{card.kicker}</p>
            <p className="mt-2 font-display text-xl font-semibold">{card.title}</p>
            <p className={`mt-3 text-sm leading-6 ${darkAttack ? 'text-slate-300/75' : 'text-slate-700'}`}>
              {card.body}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}

export default TeleportDeck
