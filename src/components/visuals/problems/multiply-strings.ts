import { problem, at, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'School multiplication',
  title: 'Where does this product belong?',
  intro: 'Digit <strong>i</strong> times digit <strong>j</strong> goes to place <strong>i + j + 1</strong>. The carries come last.',
  hook: "Digit i times digit j lands on i + j + 1.",
  code: ['places = [0] * (len(num1) + len(num2))', 'for i, a in enumerate(num1):', '    for j, b in enumerate(num2):', '        places[i + j + 1] += int(a) * int(b)', 'from right to left: pass on the tens', 'join, without leading zeros'],
  quiz: { question: 'How many digits can 99 × 999 have at most?', options: ['5', '6', '4'], answer: 0, right: 'Correct. 2 + 3 places are always enough.', wrong: 'Not quite. The array has len(num1) + len(num2) places.' },
  presets: [
    { label: '123 × 45', a: '123', b: '45', expect: '5535' },
    { label: '99 × 99', a: '99', b: '99', expect: '9801' },
    { label: '12 × 0', a: '12', b: '0', expect: '0' },
  ],
  run({ a, b }: { a: string; b: string }, add) {
    const p: number[] = Array(a.length + b.length).fill(0);
    const draw = (i: number, j: number, m: Record<number, State>) => [cells('num1', [...a], at('on', i)), cells('num2', [...b], at('on', j)), cells('places', p, m)];
    add(0, `${a.length} + ${b.length} places are always enough.`, ...draw(-1, -1, {}));
    [...a].forEach((x, i) => [...b].forEach((y, j) => {
      p[i + j + 1] += +x * +y;
      add(3, `${x} × ${y} = ${+x * +y} goes to place ${i} + ${j} + 1 = ${i + j + 1}.`, ...draw(i, j, at('on', i + j + 1)));
    }));
    for (let k = p.length - 1; k > 0; k--) {
      const t = Math.floor(p[k] / 10), v = p[k];
      p[k - 1] += t; p[k] %= 10;
      if (t) add(4, `Place ${k} holds ${v}. Keep ${v % 10}, pass on ${t}.`, ...draw(-1, -1, { ...at('ok', k), ...at('on', k - 1) }));
    }
    const r = p.join('').replace(/^0+/, '') || '0';
    add(5, `Without leading zeros: ${r}.`, ...draw(-1, -1, (() => { const z = p.findIndex((v) => v > 0); return Object.fromEntries(p.map((_, k) => [k, k < (z < 0 ? p.length - 1 : z) ? 'out' : 'ok'])) as Record<number, State>; })()));
    return r;
  },
});
