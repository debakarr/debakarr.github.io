import { problem, grid, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Column by column',
  title: 'Do all the words agree here?',
  intro: 'Check <strong>one column</strong> at a time. The first clash ends the prefix.',
  hook: "Read down the columns, stop at the first clash.",
  code: ['for i, column in enumerate(zip(*strs)):', '    if len(set(column)) > 1:', '        return strs[0][:i]', 'return min(strs, key=len)'],
  quiz: { question: 'The words are "ab" and "abc". What is the answer?', options: ['ab', 'abc', 'nothing'], answer: 0, right: 'Correct. The shorter word ends, and everything so far agreed.', wrong: 'Not quite. The prefix must fit into both words.' },
  presets: [
    { label: 'flower flow flight', strs: ['flower', 'flow', 'flight'], expect: 'fl' },
    { label: 'a short word', strs: ['inter', 'in', 'into'], expect: 'in' },
    { label: 'nothing shared', strs: ['dog', 'car', 'day'], expect: '' },
  ],
  run({ strs }: { strs: string[] }, add) {
    const wide = Math.max(...strs.map((s) => s.length)), short = Math.min(...strs.map((s) => s.length));
    const rows = strs.map((s) => [...s.padEnd(wide)].map((c) => c.trim()));
    const draw = (i: number, m: State = 'on') => grid('words', rows, (r, c) => (c === i ? m : c < i ? 'ok' : strs[r][c] ? '' : 'out'));
    add(0, 'Write the words under each other and read down the columns.', draw(-1));
    for (let i = 0; i < short; i++) {
      const same = strs.every((s) => s[i] === strs[0][i]);
      add(same ? 1 : 2, same ? `Column ${i}: all have ${strs[0][i]}.` : `Column ${i}: ${[...new Set(strs.map((s) => s[i]))].join(' and ')} clash. Stop here.`, draw(i, same ? 'on' : 'bad'), vars({ prefix: strs[0].slice(0, i + (same ? 1 : 0)) }));
      if (!same) return strs[0].slice(0, i);
    }
    add(3, `The shortest word is finished, and there was no clash. "${strs[0].slice(0, short)}" is the answer.`, draw(short, ''), vars({ prefix: strs[0].slice(0, short) }));
    return strs[0].slice(0, short);
  },
});
