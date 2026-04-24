export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function randomFloat(min, max) {
  return Math.random() * (max - min) + min
}

export function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)]
}

export function shuffleString(value) {
  return value
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('')
}
