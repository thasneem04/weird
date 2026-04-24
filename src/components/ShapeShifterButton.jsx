import { useState } from 'react'
import { randomFloat, randomInt } from '../utils/random'

const palettes = [
  'linear-gradient(135deg, rgba(34,211,238,0.9), rgba(168,85,247,0.85))',
  'linear-gradient(135deg, rgba(251,191,36,0.95), rgba(249,115,22,0.85))',
  'linear-gradient(135deg, rgba(236,72,153,0.95), rgba(99,102,241,0.8))',
  'linear-gradient(135deg, rgba(74,222,128,0.9), rgba(45,212,191,0.8))',
]

function ShapeShifterButton({ chaosMode, onClickEffect }) {
  const [style, setStyle] = useState({
    width: 190,
    height: 78,
    borderRadius: 28,
    rotate: -2,
    background: palettes[0],
  })

  const handleClick = () => {
    setStyle({
      width: randomInt(160, chaosMode ? 260 : 220),
      height: randomInt(68, chaosMode ? 140 : 110),
      borderRadius: randomInt(12, 40),
      rotate: randomFloat(-10, 10),
      background: palettes[randomInt(0, palettes.length - 1)],
    })
    onClickEffect?.({ chaosMode })
  }

  return (
    <div className="min-h-40 rounded-[1.75rem] border border-sky-200/20 bg-gradient-to-br from-sky-400/15 to-indigo-500/10 p-5">
      <p className="mb-3 text-xs uppercase tracking-[0.3em] text-sky-100/70">Shape-Shifting Button</p>
      <div className="flex h-[104px] items-center justify-center">
        <button
          type="button"
          onClick={handleClick}
          className="font-display text-lg font-semibold text-slate-950 transition-all duration-500"
          style={{
            width: `${style.width}px`,
            height: `${style.height}px`,
            borderRadius: `${style.borderRadius}px`,
            transform: `rotate(${style.rotate}deg)`,
            background: style.background,
          }}
        >
          Morph Me
        </button>
      </div>
      <p className="mt-2 text-sm text-slate-300/70">Each click gives it a new identity crisis.</p>
    </div>
  )
}

export default ShapeShifterButton
