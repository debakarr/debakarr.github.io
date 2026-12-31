import { problem, at, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Cycle detection',
  title: 'Have you had this number before?',
  intro: 'Every number leads to exactly <strong>one</strong> next number. A repeat means a circle.',
  hook: "Reaches 1 or goes round in circles.",
  code: ['seen = set()', 'while n != 1 and n not in seen:', '    seen.add(n)', '    n = sum of the squares of the digits', 'return n == 1'],
  quiz: { question: 'You get to a number you know. What follows?', options: ['The same numbers again', 'Maybe a 1 later'], answer: 0, right: 'Correct. The next number depends only on the current one.', wrong: 'Not quite. What decides the next number?' },
  presets: [
    { label: '19', n: 19, expect: true },
    { label: '2', n: 2, expect: false },
    { label: '7', n: 7, expect: true },
  ],
  run({ n }: { n: number }, add) {
    const seen: number[] = [];
    const draw = (hot = -1, m: State = 'on') => cells('seen', seen, at(m, hot), { sub: false });
    add(0, `Start with ${n}.`, draw(), vars({ n }));
    while (n !== 1 && !seen.includes(n)) {
      seen.push(n);
      const d = [...String(n)], next = d.reduce((a, x) => a + +x * +x, 0);
      add(3, `${d.map((x) => `${x}²`).join(' + ')} = ${next}.`, draw(seen.length - 1), vars({ n: next }));
      n = next;
    }
    const ok = n === 1;
    add(4, ok ? 'That is 1. The number is happy.' : `${n} was there before. From now on everything repeats, and 1 never comes. Return False.`, draw(ok ? -1 : seen.indexOf(n), 'bad'), vars({ n }));
    return ok;
  },
});
