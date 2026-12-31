import { problem, at, spans, type State } from '../kit.ts';

export default problem({
  kicker: 'Intervals',
  title: 'Is the last meeting over yet?',
  intro: 'In order of <strong>start time</strong>, each meeting needs to be checked only against the one before it.',
  hook: "Sort, then compare neighbours.",
  code: ['intervals = sorted(intervals)', 'for a, b in zip(intervals, intervals[1:]):', '    if a[1] > b[0]: return False', 'return True'],
  quiz: { question: 'One meeting ends at 10, the next starts at 10. A clash?', options: ['Yes', 'No'], answer: 1, right: 'Correct. That is why the check is >, not >=.', wrong: 'Not quite. You leave one room and walk into the next.' },
  presets: [
    { label: 'a clash', list: [[0, 30], [15, 20], [5, 10]], expect: false },
    { label: 'all fine', list: [[7, 10], [2, 4], [10, 12]], expect: true },
  ],
  run({ list }: { list: [number, number][] }, add) {
    const max = Math.max(...list.map((x) => x[1])) + 1;
    const s = [...list].sort((x, y) => x[0] - y[0]);
    const draw = (l: [number, number][], m: Record<number, State> = {}) => spans('meetings', l.map(([a, b], i) => ({ a, b, s: m[i] ?? '' })), max);
    add(0, 'The meetings as they were given.', draw(list));
    add(0, 'Sort them by start time.', draw(s));
    for (let i = 1; i < s.length; i++) {
      const ok = s[i - 1][1] <= s[i][0];
      add(ok ? 1 : 2, ok ? `The last one ended at ${s[i - 1][1]}, this one starts at ${s[i][0]}. Fine.` : `This one starts at ${s[i][0]}, but the last one runs until ${s[i - 1][1]}. Return False.`, draw(s, { [i - 1]: 'alt', [i]: ok ? 'on' : 'bad' }));
      if (!ok) return false;
    }
    add(3, 'No two neighbours clash, so nothing does. Return True.', draw(s, at('ok', ...s.keys())));
    return true;
  },
});
