let audioContext

function getContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) {
      return null
    }
    audioContext = new AudioContextClass()
  }
  return audioContext
}

function beep({ frequency, duration, type = 'sine', gain = 0.03 }) {
  const context = getContext()
  if (!context) {
    return
  }

  const oscillator = context.createOscillator()
  const volume = context.createGain()
  const now = context.currentTime

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, now)
  volume.gain.setValueAtTime(gain, now)
  volume.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  oscillator.connect(volume)
  volume.connect(context.destination)
  oscillator.start(now)
  oscillator.stop(now + duration)
}

export function playInteractionSound({ chaosMode = false, bright = false } = {}) {
  beep({
    frequency: bright ? (chaosMode ? 720 : 560) : chaosMode ? 440 : 320,
    duration: chaosMode ? 0.12 : 0.08,
    type: bright ? 'triangle' : 'sine',
    gain: chaosMode ? 0.045 : 0.03,
  })
}

export function playWarningSound({ chaosMode = false } = {}) {
  beep({ frequency: chaosMode ? 170 : 220, duration: 0.14, type: 'sawtooth', gain: 0.05 })
  window.setTimeout(() => {
    beep({ frequency: chaosMode ? 110 : 150, duration: 0.18, type: 'square', gain: 0.04 })
  }, 70)
}

export function speakPhrase(text) {
  if (!('speechSynthesis' in window)) {
    return
  }

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate = 1.05
  utterance.pitch = 1.2
  utterance.volume = 0.8
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
}
