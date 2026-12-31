import { problem, at, cells, calls, type State } from '../kit.ts';

export default problem({
  kicker: 'Stack with memory',
  title: 'What was the minimum before this one?',
  intro: 'Every entry stores the <strong>minimum so far</strong> below its value.',
  hook: "Each plate remembers the lowest below it.",
  code: ['push(val): append (val, min(val, old minimum))', 'pop(): remove the top pair', 'top(): the value on top', 'getMin(): the minimum on top'],
  quiz: { question: 'Push 4, 1, 1, then pop. What does getMin say?', options: ['1', '4'], answer: 0, right: 'Correct. The other 1 is still there, with its own note.', wrong: 'Not quite. Only one of the two 1s has gone.' },
  presets: [
    { label: '5 2 7', ops: [5, 2, 7, 'min', 'pop', 'pop', 'min'], expect: [2, 5] },
    { label: 'equal minimums', ops: [3, 1, 1, 'pop', 'min', 'pop', 'min'], expect: [1, 3] },
  ],
  run({ ops }: { ops: (number | string)[] }, add) {
    const st: [number, number][] = [], log: string[] = [], out: number[] = [];
    const draw = (m: State = 'on') => [cells('stack (top on the right)', st.map((x) => x[0]), at(m, st.length - 1), { sub: (i) => `min ${st[i][1]}` }), calls(log)];
    add(0, 'The stack is empty.', ...draw());
    for (const op of ops) {
      if (typeof op === 'number') { const old = st.length ? st[st.length - 1][1] : Infinity; st.push([op, Math.min(op, old)]); log.push(`push(${op})`); add(0, `${op} goes on top. ${op <= old ? `It is the smallest so far.` : `The minimum is still ${old}.`}`, ...draw()); }
      else if (op === 'pop') { const [v] = st.pop()!; log.push('pop()'); add(1, `${v} leaves. The note below it is still right: minimum ${st[st.length - 1][1]}.`, ...draw()); }
      else { const v = st[st.length - 1][1]; out.push(v); log.push(`getMin() = ${v}`); add(3, `Read the note on the top entry: ${v}.`, ...draw('ok')); }
    }
    return out;
  },
});
