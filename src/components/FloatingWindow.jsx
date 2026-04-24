import { useState } from 'react'

function FloatingWindow({ darkAttack, chaosMode, onChaos }) {
  const [dragging, setDragging] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const escapeWhileDragging = (event) => {
    if (!dragging) {
      return
    }

    const box = event.currentTarget.getBoundingClientRect()
    const offsetX = event.clientX > box.left + box.width / 2 ? -30 : 30
    const offsetY = event.clientY > box.top + box.height / 2 ? -20 : 20
    setPosition((current) => ({
      x: current.x + (chaosMode ? offsetX * 1.8 : offsetX),
      y: current.y + offsetY,
    }))
  }

  return (
    <div className={`rounded-[1.75rem] border p-5 ${darkAttack ? 'border-white/10 bg-white/5' : 'border-slate-900/10 bg-black/5'}`}>
      <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">Drag Chaos</p>
      <div className="mt-4 min-h-[160px] overflow-hidden rounded-[1.5rem] border border-dashed border-white/10 p-4">
        <div
          role="button"
          tabIndex={0}
          onPointerDown={() => setDragging(true)}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
          onPointerMove={escapeWhileDragging}
          className="w-fit cursor-grab rounded-[1.25rem] border border-cyan-300/30 bg-cyan-300/15 px-5 py-4 text-sm shadow-lg transition-transform"
          style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
        >
          <p className="font-display text-xl font-semibold">Drag me if you can</p>
          <button
            type="button"
            onClick={onChaos}
            className="mt-3 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-xs"
          >
            Activate Gravity Panic
          </button>
        </div>
      </div>
      <p className={`mt-3 text-sm ${darkAttack ? 'text-slate-300/75' : 'text-slate-700'}`}>
        It squirms away while being dragged because boundaries are optional here.
      </p>
    </div>
  )
}

export default FloatingWindow
