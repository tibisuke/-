import { loadSave, saveGame } from './saveLoad.js';

export function canUnlock(trigger = {}, save = loadSave()) {
  if (trigger.event) return true;
  if (trigger.logCount) return save.unlockedLogs.length >= trigger.logCount;
  return Object.entries(trigger).every(([k, v]) => save.flags?.[k] === v || save[k] === v);
}

export function checkNo100Unlock(save) {
  const allCollected = save.unlockedLogs.length >= 100;
  const correctOrder = save.logOrder.every((v, i) => v === i + 1);
  const neverDenied = save.negationCount === 0;
  const accepted = save.acceptedExistence === true;
  const allBoss = save.bossDefeated.bossAll === true;
  return allCollected && correctOrder && neverDenied && accepted && allBoss;
}

export function markLogPlayed(logId) {
  const save = loadSave();
  if (!save.playedLogs.includes(logId)) save.playedLogs.push(logId);
  save.logOrder.push(logId);
  save.no100Unlocked = checkNo100Unlock(save);
  saveGame(save);
}

export function applyNo99Choice(choice) {
  const save = loadSave();
  if (save.no99Selected) return false;
  save.no99Selected = true;
  save.no99Choice = choice;
  saveGame(save);
  return true;
}
