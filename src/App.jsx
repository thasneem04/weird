import { useEffect, useMemo, useState } from 'react'
import ChaosProvider from './context/ChaosContext'
import ChaosToggle from './components/ChaosToggle'
import CursorTrail from './components/CursorTrail'
import ErrorPopups from './components/ErrorPopups'
import EscapingButton from './components/EscapingButton'
import ExplodingButtons from './components/ExplodingButtons'
import FloatingDecor from './components/FloatingDecor'
import FloatingWindow from './components/FloatingWindow'
import LoadingScreen from './components/LoadingScreen'
import ProgressTrap from './components/ProgressTrap'
import TeleportDeck from './components/TeleportDeck'
import VirusAlert from './components/VirusAlert'
import EmojiRain from './components/EmojiRain'
import ChaosInput from './components/ChaosInput'
import useChaos from './hooks/useChaos'
import useFirstVisit from './hooks/useFirstVisit'
import useGlitch from './hooks/useGlitch'
import useRandomEvent from './hooks/useRandomEvent'
import useReverseScroll from './hooks/useReverseScroll'
import { backgrounds, fakeErrors, liarTexts, narratorLines, teleportCards } from './utils/messages'
import { pickRandom } from './utils/random'
import { playInteractionSound, playWarningSound, speakPhrase } from './utils/sounds'

const loaderMs = 2300

function PlaygroundShell() {
  const isFirstVisit = useFirstVisit()
  const {
    mode,
    intensity,
    themeFlavor,
    timeScale,
    layoutFlip,
    screenShake,
    gravityBurst,
    eventLog,
    cycleMode,
    triggerEvent,
    resetChaos,
  } = useChaos()

  const glitchMode = useGlitch()
  const [isLoading, setIsLoading] = useState(isFirstVisit)
  const [backgroundIndex, setBackgroundIndex] = useState(0)
  const [emojiRain, setEmojiRain] = useState(false)
  const [virusAlert, setVirusAlert] = useState(false)
  const [fakeClosing, setFakeClosing] = useState(false)
  const [liarText, setLiarText] = useState(liarTexts[0].start)
  const [invisibleReveal, setInvisibleReveal] = useState(false)
  const [fakeActionCount, setFakeActionCount] = useState(0)
  const [teleportBurst, setTeleportBurst] = useState(0)
  const [uiFreeze, setUiFreeze] = useState(false)

  const chaosMode = mode !== 'normal'
  const insanityMode = mode === 'insanity'

  useReverseScroll(chaosMode)

  useEffect(() => {
    if (!isFirstVisit) {
      setIsLoading(false)
      return undefined
    }

    const timer = window.setTimeout(() => setIsLoading(false), loaderMs)
    return () => window.clearTimeout(timer)
  }, [isFirstVisit])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBackgroundIndex((current) => (current + 1) % backgrounds.length)
    }, insanityMode ? 2800 : chaosMode ? 4300 : 7800)

    return () => window.clearInterval(timer)
  }, [chaosMode, insanityMode])

  useEffect(() => {
    const next = pickRandom(liarTexts)
    setLiarText(next.start)
    const timer = window.setTimeout(() => setLiarText(next.end), insanityMode ? 900 : 1500)
    return () => window.clearTimeout(timer)
  }, [fakeActionCount, insanityMode])

  const randomEventHandlers = useMemo(
    () => ({
      allowNormal: true,
      onPopup: () => setTeleportBurst((value) => value + 1),
      onShake: () => playWarningSound({ chaosMode }),
      onEmojiRain: () => {
        setEmojiRain(true)
        window.setTimeout(() => setEmojiRain(false), 2400)
      },
      onFreeze: () => {
        setUiFreeze(true)
        window.setTimeout(() => setUiFreeze(false), 650)
      },
      onGravity: () => playInteractionSound({ chaosMode, bright: true }),
      onFlip: () => setInvisibleReveal((value) => !value),
      onThemeFlip: () => setBackgroundIndex((current) => (current + 1) % backgrounds.length),
      onTimeWarp: () => playInteractionSound({ chaosMode }),
    }),
    [chaosMode],
  )

  useRandomEvent(randomEventHandlers)

  const shellClasses = useMemo(() => {
    return [
      'relative min-h-screen overflow-hidden transition-[background,filter,transform,opacity] duration-700',
      themeFlavor === 'light'
        ? 'bg-stone-50 text-slate-950'
        : themeFlavor === 'neon'
          ? 'text-cyan-50 saturate-150'
          : 'text-slate-100',
      glitchMode ? 'chaos-glitch' : '',
      screenShake ? 'animate-wiggle' : '',
      layoutFlip ? 'rotate-180' : '',
      uiFreeze ? 'pointer-events-none opacity-90 blur-[1px]' : '',
    ]
      .filter(Boolean)
      .join(' ')
  }, [glitchMode, layoutFlip, screenShake, themeFlavor, uiFreeze])

  const cardTone =
    themeFlavor === 'light'
      ? 'border-slate-900/10 bg-white/75 text-slate-950'
      : themeFlavor === 'neon'
        ? 'border-cyan-200/20 bg-slate-950/50 text-cyan-50 shadow-[0_0_40px_rgba(34,211,238,0.12)]'
        : 'border-white/10 bg-slate-950/50 text-slate-100'

  const backgroundStyle = {
    background: backgrounds[backgroundIndex].value,
    transitionDuration: `${900 / timeScale}ms`,
  }

  const triggerFakeClick = () => {
    setFakeActionCount((count) => count + 1)
    setTeleportBurst((count) => count + 1)
    triggerEvent('shake')
    setBackgroundIndex((current) => (current + 1) % backgrounds.length)
    playInteractionSound({ chaosMode, bright: true })
  }

  const launchVirusJoke = () => {
    setVirusAlert(true)
    triggerEvent('shake')
    playWarningSound({ chaosMode: true })
    speakPhrase(pickRandom(narratorLines))
  }

  const fakeClose = () => {
    setFakeClosing(true)
    playWarningSound({ chaosMode })
    window.setTimeout(() => setFakeClosing(false), 1500)
  }

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className={shellClasses} style={backgroundStyle}>
      <CursorTrail chaosMode={chaosMode} />
      <FloatingDecor count={insanityMode ? 26 : chaosMode ? 18 : 10} chaosMode={chaosMode} gravityMode={gravityBurst} />
      <EmojiRain active={emojiRain} />
      <ErrorPopups chaosMode={chaosMode} messages={fakeErrors} darkAttack={themeFlavor !== 'light'} />
      <VirusAlert
        open={virusAlert}
        onClose={() => setVirusAlert(false)}
        onMutate={() => {
          triggerEvent('gravity')
          speakPhrase('Gravity enabled. Pretend this helps.')
        }}
      />

      {fakeClosing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white">
          <div className="rounded-[2rem] border border-white/10 bg-white/10 px-8 py-6 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">System Shutdown</p>
            <p className="mt-3 font-display text-3xl font-bold">Closing everything...</p>
            <p className="mt-2 text-sm text-white/75">Actually no. Drama complete.</p>
          </div>
        </div>
      ) : null}

      <div className="grain pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.18),transparent_20%)]" />

      <main className="relative z-10 px-4 py-8 sm:px-6 lg:px-10">
        <section className={`mx-auto w-full max-w-6xl rounded-[2rem] border p-5 backdrop-blur-2xl sm:p-7 lg:p-10 ${cardTone}`}>
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <p className="mb-3 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-cyan-100/80">
                Controlled Chaos Engine
              </p>
              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-7xl">
                Weird UI Playground
              </h1>
              <p className={`mt-4 max-w-2xl text-sm leading-7 sm:text-base ${themeFlavor === 'light' ? 'text-slate-700' : 'text-slate-300/85'}`}>
                The original playful interface has been upgraded into a living, slightly untrustworthy system.
                Weirdness now spreads through the whole layout instead of isolated gimmicks.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ChaosToggle mode={mode} onToggle={cycleMode} />
              <button
                type="button"
                onClick={resetChaos}
                className={`rounded-full border px-4 py-3 text-sm transition ${cardTone}`}
              >
                Reset Control
              </button>
              <button
                type="button"
                onClick={launchVirusJoke}
                className="rounded-full border border-rose-300/30 bg-rose-400/15 px-4 py-3 text-sm text-rose-50 transition hover:bg-rose-400/25"
              >
                Virus Detected
              </button>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="space-y-5">
              <div className="grid gap-5 xl:grid-cols-2">
                <EscapingButton chaosMode={chaosMode} darkAttack={themeFlavor !== 'light'} onMove={() => playInteractionSound({ chaosMode, bright: true })} />
                <FloatingWindow
                  darkAttack={themeFlavor !== 'light'}
                  chaosMode={chaosMode}
                  onChaos={() => {
                    triggerEvent('gravity')
                    speakPhrase('Drag chaos activated.')
                  }}
                />
              </div>

              <TeleportDeck
                cards={teleportCards}
                chaosMode={chaosMode}
                darkAttack={themeFlavor !== 'light'}
                gravityMode={gravityBurst}
                burstKey={teleportBurst}
                onActivate={(effect) => {
                  if (effect === 'flip') {
                    triggerEvent('flip')
                  }
                  if (effect === 'glitch') {
                    triggerEvent('shake', { duration: 420 })
                  }
                  if (effect === 'voice') {
                    speakPhrase(pickRandom(narratorLines))
                  }
                  playInteractionSound({ chaosMode })
                }}
              />

              <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
                <ExplodingButtons
                  chaosMode={chaosMode}
                  darkAttack={themeFlavor !== 'light'}
                  invisibleReveal={invisibleReveal}
                  onExplode={() => {
                    setEmojiRain(true)
                    window.setTimeout(() => setEmojiRain(false), 2200)
                    playInteractionSound({ chaosMode, bright: true })
                  }}
                />

                <div className={`tilting-card rounded-[1.75rem] border p-5 ${cardTone}`}>
                  <p className="text-xs uppercase tracking-[0.3em] text-fuchsia-300/70">Fake Click + Text Lies</p>
                  <p className="mt-3 font-display text-3xl font-semibold">{liarText}</p>
                  <p className={`mt-4 text-sm leading-7 ${themeFlavor === 'light' ? 'text-slate-700' : 'text-slate-300/75'}`}>
                    Hovering and clicking in one zone can trigger movement, theme changes, or teleportation somewhere else.
                    The sentence above is also a liar by design.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={triggerFakeClick}
                      onMouseEnter={() => setInvisibleReveal((value) => !value)}
                      className="rounded-full border border-cyan-300/30 bg-cyan-300/15 px-4 py-3 text-sm transition hover:-translate-y-1"
                    >
                      Totally Normal Button
                    </button>
                    <button
                      type="button"
                      onClick={fakeClose}
                      className="rounded-full border border-white/10 px-4 py-3 text-sm transition hover:scale-105"
                    >
                      Pretend To Close
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <aside className="space-y-5">
              <ProgressTrap
                chaosMode={chaosMode}
                darkAttack={themeFlavor !== 'light'}
                onFinish={() => {
                  setFakeActionCount((value) => value + 1)
                  speakPhrase('Progress complete. Morally, not technically.')
                }}
              />

              <ChaosInput
                darkAttack={themeFlavor !== 'light'}
                onChaos={(value) => {
                  if (value.length > 5) {
                    playInteractionSound({ chaosMode, bright: true })
                  }
                }}
              />

              <div className={`tilting-card rounded-[1.75rem] border p-5 ${cardTone}`}>
                <p className="text-xs uppercase tracking-[0.3em] text-amber-300/80">Global Chaos State</p>
                <div className={`mt-4 space-y-3 text-sm ${themeFlavor === 'light' ? 'text-slate-700' : 'text-slate-200/80'}`}>
                  <p>Mode: {mode}</p>
                  <p>Intensity: {intensity}/3</p>
                  <p>Theme flavor: {themeFlavor}</p>
                  <p>Time distortion: {timeScale.toFixed(2)}x</p>
                  <p>Recent events: {eventLog.length}</p>
                </div>
              </div>

              <div className={`tilting-card rounded-[1.75rem] border p-5 ${cardTone}`}>
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-300/80">Recovery Options</p>
                <ul className={`mt-4 space-y-3 text-sm ${themeFlavor === 'light' ? 'text-slate-700' : 'text-slate-200/80'}`}>
                  <li>Cycle back to Normal Mode for low weirdness.</li>
                  <li>Reset Control restores a stable baseline instantly.</li>
                  <li>Random events are spaced out so the site stays usable.</li>
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </div>
  )
}

function App() {
  return (
    <ChaosProvider>
      <PlaygroundShell />
    </ChaosProvider>
  )
}

export default App
