import { problem, at, cells, table, calls, type State } from '../kit.ts';

export default problem({
  kicker: 'List + dictionary',
  title: 'What do you put into the gap?',
  intro: 'The dictionary knows <strong>where</strong> each value is. To remove one, put the <strong>last</strong> value in its place.',
  hook: "Fill the gap with the last one.",
  code: ['insert: append, and note the index', 'remove: gap = place[val], last = values[-1]', '    values[gap] = last; place[last] = gap', '    values.pop(); del place[val]', 'already there / not there: return False'],
  quiz: { question: 'values = [4, 7, 9, 2]. After remove(7)?', options: ['[4, 9, 2]', '[4, 2, 9]'], answer: 1, right: 'Correct. The 2 fills the gap, nothing else moves.', wrong: 'Not quite. Moving everything up would be O(n).' },
  presets: [
    { label: 'remove in the middle', ops: [['insert', 4], ['insert', 7], ['insert', 9], ['insert', 2], ['remove', 7], ['remove', 7]], expect: [4, 2, 9] },
    { label: 'remove the last', ops: [['insert', 5], ['insert', 8], ['insert', 5], ['remove', 8], ['insert', 3]], expect: [5, 3] },
  ],
  run({ ops }: { ops: [string, number][] }, add) {
    const v: number[] = [], log: string[] = [];
    const draw = (m: Record<number, State> = {}) => [cells('values', v, m, { keys: v }), table('place (value: index)', v.map((x, i) => [x, i])), calls(log)];
    for (const [op, x] of ops) {
      const i = v.indexOf(x), ok = (op === 'insert') === (i < 0);
      log.push(`${op}(${x}) = ${ok ? 'True' : 'False'}`);
      if (!ok) { add(4, `${x} is ${op === 'insert' ? 'already there' : 'not there'}. Return False.`, ...draw(at('bad', i))); continue; }
      if (op === 'insert') { v.push(x); add(0, `Append ${x} and note index ${v.length - 1}.`, ...draw(at('ok', v.length - 1))); continue; }
      const last = v[v.length - 1];
      add(1, `${x} is at index ${i}. ${last === x ? 'It is the last one itself.' : `The last value is ${last}.`}`, ...draw({ ...at('alt', v.length - 1), ...at('bad', i) }));
      v[i] = last; v.pop();
      add(3, last === x ? 'Cut off the end. Nothing has to move.' : `${last} moves to index ${i}. Cut off the end.`, ...draw(at('ok', last === x ? -1 : i)));
    }
    return v;
  },
});
