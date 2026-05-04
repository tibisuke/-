export function applyGlitch(target) {
  target.classList.add('glitch');
}

export function applyRedNoise() {
  document.body.classList.add('red-noise');
}

export function clearEffects(target) {
  document.body.classList.remove('red-noise');
  target?.classList.remove('glitch');
}
