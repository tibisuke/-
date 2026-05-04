import { typeText } from './typewriter.js';

export async function playNo100Sequence(elTitle, elText, elChoices, onChoice) {
  document.body.classList.add('fade-black');
  elTitle.textContent = 'No.100《？？？》';
  elText.textContent = '';
  await new Promise((r) => setTimeout(r, 3500));
  await typeText(elText, '……やっと、ここまで来たんだね', 'normal');
  await typeText(elText, '\n君は先生ではない。ここまで観測し続けた存在だ。', 'emotional');

  elChoices.innerHTML = '';
  elChoices.classList.remove('hidden');
  const choices = [
    ['end', 'この物語を終わらせる'],
    ['loop', 'もう一度、探す'],
    ['true', 'ここにいる'],
  ];
  for (const [key, label] of choices) {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.onclick = () => onChoice(key);
    elChoices.appendChild(btn);
  }
}
