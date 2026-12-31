import { problem, grid, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Rejection sampling',
  title: 'What do you do with the leftovers?',
  intro: 'Two throws number the cells from 1 to 49. Up to <strong>40</strong> can be shared fairly. Beyond that, <strong>throw again</strong>.',
  hook: "Doesn't fit? Throw again.",
  code: ['while True:', '    number = (rand7() - 1) * 7 + rand7()', '    if number <= 40:', '        return number % 10 + 1'],
  quiz: { question: 'Why not simply use number % 10 for all 49?', options: ['Some results would be more frequent', 'It is slower', '% needs a power of two'], answer: 0, right: 'Correct. The remainder 0 would occur only four times, the others five.', wrong: 'Not quite. Can you deal 49 cards evenly to 10 people?' },
  presets: [
    { label: 'fits at once', throws: [[3, 4]], expect: 9 },
    { label: 'one rejection', throws: [[7, 2], [2, 6]], expect: 4 },
    { label: 'two rejections', throws: [[6, 7], [7, 7], [6, 5]], expect: 1 },
  ],
  run({ throws }: { throws: number[][] }, add) {
    const board = Array.from({ length: 7 }, (_, r) => Array.from({ length: 7 }, (_, c) => { const n = r * 7 + c + 1; return n <= 40 ? n % 10 + 1 : '×'; }));
    const draw = (r = 0, c = 0, m: State = 'on') => grid('result for each pair (first throw down, second across)', board, (i, j) => (i === r - 1 && j === c - 1 ? m : i * 7 + j + 1 > 40 ? 'out' : ''), { rowHead: [1, 2, 3, 4, 5, 6, 7], colHead: [1, 2, 3, 4, 5, 6, 7] });
    add(0, 'Each cell is equally likely. Each result from 1 to 10 appears exactly four times.', draw());
    let res = 0;
    for (const [r, c] of throws) {
      const n = (r - 1) * 7 + c;
      add(1, `Throw ${r} and ${c}: number ${r - 1} × 7 + ${c} = ${n}.`, draw(r, c), vars({ number: n }));
      if (n > 40) { add(2, `${n} is above 40. Throw it away and start again.`, draw(r, c, 'bad'), vars({ number: n })); continue; }
      res = n % 10 + 1;
      add(3, `${n} fits. The result is ${n % 10} + 1 = ${res}.`, draw(r, c, 'ok'), vars({ number: n, result: res }));
    }
    return res;
  },
});
