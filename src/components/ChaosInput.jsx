import { useEffect, useState } from 'react'
import { shuffleString } from '../utils/random'

function ChaosInput({ darkAttack, onChaos }) {
  const [value, setValue] = useState('')

  useEffect(() => {
    if (!value) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setValue((current) => shuffleString(current))
    }, 900)

    return () => window.clearTimeout(timer)
  }, [value])

  return (
    <div className={`rounded-[1.75rem] border p-5 ${darkAttack ? 'border-white/10 bg-white/5' : 'border-slate-900/10 bg-black/5'}`}>
      <p className="text-xs uppercase tracking-[0.3em] text-indigo-300/80">Typing Chaos</p>
      <label className="mt-4 block">
        <span className={`mb-2 block text-sm ${darkAttack ? 'text-slate-300/75' : 'text-slate-700'}`}>
          Type a message and watch the letters betray you.
        </span>
        <input
          value={value}
          onChange={(event) => {
            setValue(event.target.value)
            onChaos?.(event.target.value)
          }}
          placeholder="This input cannot keep a secret"
          className={`w-full rounded-[1.25rem] border px-4 py-3 outline-none transition ${
            darkAttack
              ? 'border-white/10 bg-slate-900/80 text-white placeholder:text-slate-500'
              : 'border-slate-900/10 bg-white text-slate-950 placeholder:text-slate-400'
          }`}
        />
      </label>
    </div>
  )
}

export default ChaosInput
