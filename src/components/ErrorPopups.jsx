import { useEffect, useState } from 'react'
import { pickRandom } from '../utils/random'

function ErrorPopups({ chaosMode, messages, darkAttack }) {
  const [stack, setStack] = useState([])

  useEffect(() => {
    const timer = window.setInterval(() => {
      const odds = chaosMode ? 0.65 : 0.3
      if (Math.random() > odds || stack.length > 2) {
        return
      }

      setStack((previous) => [
        ...previous,
        {
          id: `${Date.now()}-${Math.random()}`,
          text: pickRandom(messages),
        },
      ])
    }, chaosMode ? 4200 : 7600)

    return () => window.clearInterval(timer)
  }, [chaosMode, messages, stack.length])

  return (
    <div className="fixed right-4 top-4 z-40 flex w-[min(92vw,340px)] flex-col gap-3">
      {stack.map((popup) => (
        <div
          key={popup.id}
          className={`rounded-[1.4rem] border p-4 shadow-2xl backdrop-blur-xl ${
            darkAttack
              ? 'border-white/10 bg-slate-900/90 text-slate-100'
              : 'border-slate-900/10 bg-white/90 text-slate-950'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-rose-400/80">Fake Error</p>
              <p className="mt-2 text-sm leading-6">{popup.text}</p>
            </div>
            <button
              type="button"
              onClick={() => setStack((previous) => previous.filter((item) => item.id !== popup.id))}
              className="rounded-full border border-white/10 px-3 py-1 text-xs transition hover:bg-white/10"
            >
              Close
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ErrorPopups
