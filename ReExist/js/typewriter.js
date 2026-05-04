export const SPEED = {
  normal: 28,
  emotional: 40,
  glitchMin: 20,
  glitchMax: 60,
};

export async function typeText(el, text, mode = 'normal') {
  el.textContent = '';
  for (const ch of text) {
    el.textContent += ch;
    const wait = mode === 'glitch'
      ? Math.floor(Math.random() * (SPEED.glitchMax - SPEED.glitchMin + 1)) + SPEED.glitchMin
      : SPEED[mode] ?? SPEED.normal;
    await new Promise((r) => setTimeout(r, wait));
  }
}
