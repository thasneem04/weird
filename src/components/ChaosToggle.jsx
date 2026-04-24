function ChaosToggle({ mode, onToggle }) {
  const styles = {
    normal: 'border-emerald-200/40 bg-emerald-300/20 text-emerald-50',
    chaos: 'border-amber-200/40 bg-amber-300/20 text-amber-50',
    insanity: 'border-rose-200/40 bg-rose-400/20 text-rose-50',
  }

  const labels = {
    normal: 'Normal Mode',
    chaos: 'Chaos Mode',
    insanity: 'Insanity Mode',
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`inline-flex items-center gap-3 rounded-full border px-4 py-3 text-sm transition duration-300 ${styles[mode]}`}
    >
      <span
        className={`h-3 w-3 rounded-full ${
          mode === 'normal'
            ? 'bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.9)]'
            : mode === 'chaos'
              ? 'bg-amber-300 shadow-[0_0_18px_rgba(253,224,71,0.9)]'
              : 'bg-rose-300 shadow-[0_0_18px_rgba(253,164,175,0.9)]'
        }`}
      />
      <span>{labels[mode]}</span>
    </button>
  )
}

export default ChaosToggle
