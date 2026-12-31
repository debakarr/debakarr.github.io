import { problem, ptr, chain, type State } from '../kit.ts';

export default problem({
  kicker: 'Linked list surgery',
  title: 'Who comes before the next group?',
  intro: 'Count <strong>k</strong> nodes, turn them round, hook them back in. An incomplete group stays.',
  hook: "Count first, then turn, then hook up.",
  code: ['before = dummy', 'count k nodes; fewer left: return dummy.next', 'first, after = before.next, last.next', 'reverse the arrows from first to last', 'before.next = last', 'before = first'],
  quiz: { question: 'The group 4 → 5 → 6 is reversed. Who is "before" now?', options: ['4', '5', '6'], answer: 0, right: 'Correct. 4 was first and is now last in its group.', wrong: 'Not quite. After turning it reads 6 → 5 → 4. Who stands next to the following group?' },
  presets: [
    { label: 'k = 2', v: [1, 2, 3, 4, 5], k: 2, expect: [2, 1, 4, 3, 5] },
    { label: 'k = 3', v: [1, 2, 3, 4, 5, 6, 7], k: 3, expect: [3, 2, 1, 6, 5, 4, 7] },
  ],
  run({ v, k }: { v: number[]; k: number }, add) {
    let a = [...v];
    let done = 0;
    const draw = (n: number, m: State = 'on') => chain('', a, (i) => (i < done ? 'ok' : i < done + n ? m : ''), { keys: a, tags: ptr(done ? { before: done - 1 } : {}) });
    add(0, 'Before the first group there is a dummy node, not shown here.', draw(0));
    while (done + k <= a.length) {
      add(1, `There are ${k} nodes: ${a.slice(done, done + k).join(', ')}.`, draw(k, 'alt'));
      for (let j = 1; j < k; j++) { const x = a.splice(done + j, 1)[0]; a.splice(done, 0, x); add(3, `Turn the arrow: ${x} now comes first.`, draw(j + 1)); }
      done += k;
      add(5, `Hook the group back in. ${a[done - 1]} is its last node, so it comes before the next group.`, draw(0));
    }
    const left = a.length - done;
    add(1, left ? `Only ${left} left, fewer than ${k}. ${left > 1 ? 'They stay' : 'It stays'} as ${left > 1 ? 'they are' : 'it is'}.` : 'Nothing left. Done.', draw(left, 'alt'));
    return a;
  },
});
