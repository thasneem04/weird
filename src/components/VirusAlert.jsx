function VirusAlert({ open, onClose, onMutate }) {
  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-md">
      <div className="w-full max-w-md rounded-[2rem] border border-rose-300/30 bg-slate-950 p-6 text-slate-100 shadow-2xl shadow-rose-950/40">
        <p className="text-xs uppercase tracking-[0.3em] text-rose-300/80">Fake Virus Detected</p>
        <h3 className="mt-3 font-display text-3xl font-bold">Suspicious silliness found.</h3>
        <p className="mt-3 text-sm leading-7 text-slate-300/80">
          We discovered 14 critical nonsense files and 1 emotionally unstable button.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={onMutate}
            className="rounded-full border border-rose-300/30 bg-rose-400/15 px-4 py-3 text-sm"
          >
            Mutate Anyway
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/10 px-4 py-3 text-sm"
          >
            False Alarm
          </button>
        </div>
      </div>
    </div>
  )
}

export default VirusAlert
