import { useState } from 'react'
import { pickRandom, randomInt } from '../utils/random'

const labels = ['Submit', 'Cancel', 'Maybe', 'Absolutely Not', 'Try Again', 'Oops']

function ExplodingButtons({ chaosMode, darkAttack, invisibleReveal, onExplode }) {
  const [buttons, setButtons] = useState([{ id: 1, label: 'Submit' }])

  const explode = (id) => {
    setButtons((previous) => {
      const clones = Array.from({ length: chaosMode ? 4 : 2 }, (_, index) => ({
        id: Date.now() + index + randomInt(1, 999),
        label: pickRandom(labels),
      }))
      return [...previous.filter((button) => button.id !== id), ...clones]
    })
    onExplode?.()
  }

  return (
    <div className={`rounded-[1.75rem] border p-5 ${darkAttack ? 'border-white/10 bg-white/5' : 'border-slate-900/10 bg-black/5'}`}>
      <p className="text-xs uppercase tracking-[0.3em] text-fuchsia-300/80">Button Explosion</p>
      <div className="mt-4 flex min-h-[180px] flex-wrap items-start gap-3">
        {buttons.map((button, index) => (
          <button
            key={button.id}
            type="button"
            onClick={() => explode(button.id)}
            className={`rounded-full border px-4 py-2 text-sm transition hover:scale-105 ${
              invisibleReveal || index === 0 ? 'opacity-100' : 'opacity-15'
            } ${darkAttack ? 'border-white/10 bg-white/10' : 'border-slate-900/10 bg-white/80'}`}
          >
            {index === 0 && button.label === 'Submit' ? 'Submit' : button.label}
          </button>
        ))}
      </div>
      <p className={`text-sm ${darkAttack ? 'text-slate-300/75' : 'text-slate-700'}`}>
        Some buttons hide until the interface decides you deserve them.
      </p>
    </div>
  )
}

export default ExplodingButtons
