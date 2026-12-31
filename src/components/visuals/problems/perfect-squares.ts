import { problem, cells } from '../kit.ts';

export default problem({
  kicker: 'Dynamic programming',
  title: 'Which square was the last one?',
  intro: 'Take away <strong>1, 4, 9 …</strong> and look up what the rest needs. The best one, plus one.',
  hook: "One square off, look up the rest.",
  code: ['need = [0] * (n + 1)', 'for total in range(1, n + 1):', '    for every square that fits:', '        best = min(best, need[total - square] + 1)', '    need[total] = best', 'return need[n]'],
  quiz: { question: 'How many squares does 18 need?', options: ['2', '3', '4'], answer: 0, right: 'Correct. 9 + 9. Starting with 16 would take three.', wrong: 'Not quite. Try it without the 16.' },
  presets: [
    { label: 'n = 12', n: 12, expect: 3 },
    { label: 'n = 13', n: 13, expect: 2 },
    { label: 'n = 7', n: 7, expect: 4 },
  ],
  run({ n }: { n: number }, add) {
    const need = [0];
    const all = Array.from({ length: n + 1 }, (_, i) => i);
    const draw = (t: number, from: number[] = [], pick = -1) => cells('squares needed (small: number)', all.map((i) => need[i] ?? ''), (i) => (i === t ? 'on' : i === pick ? 'ok' : from.includes(i) ? 'alt' : ''));
    add(0, 'To reach 0, you need nothing.', draw(0));
    for (let t = 1; t <= n; t++) {
      const from: number[] = [];
      for (let r = 1; r * r <= t; r++) from.push(t - r * r);
      const pick = from.reduce((a, b) => (need[b] < need[a] ? b : a));
      need.push(need[pick] + 1);
      add(3, from.length === 1 ? `${t}: only a 1 fits. ${need[pick]} + 1 = ${need[t]}.` : `${t}: take away ${from.map((f) => t - f).join(', ')}. The rests need ${from.map((f) => need[f]).join(', ')}. Best: ${t - pick}, so ${need[t]}.`, draw(t, from, pick));
    }
    add(5, `${n} needs ${need[n]} square${need[n] > 1 ? 's' : ''}.`, draw(n));
    return need[n];
  },
});
