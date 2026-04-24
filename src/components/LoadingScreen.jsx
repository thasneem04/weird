function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
      <div className="w-full max-w-lg rounded-[2rem] border border-cyan-200/10 bg-white/5 p-8 text-center shadow-neon backdrop-blur-xl">
        <div className="mx-auto mb-5 h-24 w-24 animate-spin rounded-full border-4 border-cyan-300/20 border-t-cyan-300" />
        <p className="text-xs uppercase tracking-[0.45em] text-cyan-100/60">Calibrating nonsense</p>
        <h2 className="mt-3 font-display text-4xl font-bold text-white">Preparing Chaos Edition...</h2>
        <p className="mt-3 text-sm text-slate-300/75">Installing harmless confusion. Please do not trust the progress.</p>
      </div>
    </div>
  )
}

export default LoadingScreen
