import { typeText } from './typewriter.js';
import { loadSave, saveGame, resetSave } from './saveLoad.js';
import { markLogPlayed, applyNo99Choice } from './logSystem.js';
import { playNo100Sequence } from './no100.js';
import logs from '../data/logs.json' with { type: 'json' };

const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
if (startBtn) startBtn.onclick = () => { window.location.href = 'game.html'; };
if (resetBtn) resetBtn.onclick = () => { resetSave(); alert('Save reset'); };

const list = document.getElementById('logList');
if (list) {
  const save = loadSave();
  const elTitle = document.getElementById('logTitle');
  const elText = document.getElementById('logText');
  const elChoices = document.getElementById('choices');

  const unlocked = logs.filter((l) => save.unlockedLogs.includes(l.id));
  unlocked.forEach((log) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.textContent = `No.${String(log.id).padStart(2, '0')} ${log.title}`;
    btn.onclick = async () => {
      elTitle.textContent = btn.textContent;
      if (log.id === 100) {
        await playNo100Sequence(elTitle, elText, elChoices, (choice) => {
          const ok = applyNo99Choice(choice);
          elText.textContent += ok ? `\n選択: ${choice}` : '\nこの選択は変更できない。';
        });
      } else {
        await typeText(elText, log.text, log.type === 'emotional' ? 'emotional' : 'normal');
        markLogPlayed(log.id);
      }
    };
    li.appendChild(btn);
    list.appendChild(li);
  });

  const checkOrientation = () => {
    const warning = document.getElementById('orientationWarning');
    if (window.innerHeight > window.innerWidth) warning.classList.remove('hidden');
    else warning.classList.add('hidden');
  };
  window.addEventListener('resize', checkOrientation);
  checkOrientation();

  saveGame(save);
}
