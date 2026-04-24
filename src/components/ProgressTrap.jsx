import { useEffect, useState } from 'react'

function ProgressTrap({ chaosMode, darkAttack, onFinish }) {
  const [progress, setProgress] = useState(7)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 99) {
          return 99
        }
        return Math.min(value + (chaosMode ? 7 : 4), 99)
      })
    }, chaosMode ? 700 : 950)

    return () => window.clearInterval(timer)
  }, [chaosMode])

  return (
    <div className={`rounded-[1.75rem] border p-5 ${darkAttack ? 'border-white/10 bg-white/5' : 'border-slate-900/10 bg-black/5'}`}>
      <p className="text-xs uppercase tracking-[0.3em] text-sky-300/80">Fake Progress</p>
      <p className="mt-3 font-display text-3xl font-semibold">System upgrade: {progress}%</p>
      <div className="mt-4 h-4 overflow-hidden rounded-full bg-black/20">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300 transition-all duration-700"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className={`text-sm ${darkAttack ? 'text-slate-300/75' : 'text-slate-700'}`}>
          It gets stuck at 99% because suspense is a feature.
        </p>
        <button
          type="button"
          onClick={onFinish}
          className="rounded-full border border-white/10 px-3 py-2 text-xs transition hover:bg-white/10"
        >
          Force Completion
        </button>
      </div>
    </div>
  )
}

export default ProgressTrap
