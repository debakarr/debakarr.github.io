import { problem, at, chain, type State } from '../kit.ts';

export default problem({
  kicker: 'Linked list merge',
  title: 'Which of the two heads goes next?',
  intro: 'Both lists are sorted, so the next node is always <strong>one of the two heads</strong>.',
  hook: "Take the smaller head.",
  code: ['dummy = tail = ListNode()', 'while a and b:', '    if a.val <= b.val: tail.next, a = a, a.next', '    else: tail.next, b = b, b.next', '    tail = tail.next', 'tail.next = a or b', 'return dummy.next'],
  quiz: { question: 'What is the dummy node for?', options: ['It marks the end', 'The first node needs something to attach to', 'It stores the length'], answer: 1, right: 'Correct. Without it, the first node would be a special case.', wrong: 'Not quite. What would tail be before we picked the first node?' },
  presets: [
    { label: '1 2 4 + 1 3 4', a: [1, 2, 4], b: [1, 3, 4], expect: [1, 1, 2, 3, 4, 4] },
    { label: 'one runs out', a: [5], b: [1, 2, 4, 6, 7], expect: [1, 2, 4, 5, 6, 7] },
    { label: 'one is empty', a: [], b: [0], expect: [0] },
  ],
  run({ a, b }: { a: number[]; b: number[] }, add) {
    let i = 0, j = 0;
    const out: number[] = [];
    const draw = (m: State = 'on') => [chain('a', a.slice(i), at(m, 0)), chain('b', b.slice(j), at(m, 0)), chain('merged', ['•', ...out], at('ok', out.length), { end: '' })];
    add(0, 'The dummy node • gives the first real node something to attach to.', ...draw());
    while (i < a.length && j < b.length) {
      const useA = a[i] <= b[j], text = `${a[i]} against ${b[j]}`;
      out.push(useA ? a[i++] : b[j++]);
      add(useA ? 2 : 3, `${text}: take ${out[out.length - 1]} from ${useA ? 'a' : 'b'}.`, ...draw());
    }
    const rest = i < a.length ? a.slice(i) : b.slice(j);
    out.push(...rest); i = a.length; j = b.length;
    add(5, rest.length ? `One list is empty. Attach the rest (${rest.join(', ')}) in one go.` : 'Both lists are empty.', ...draw());
    add(6, 'Return what comes after the dummy.', chain('answer', out, () => 'ok'));
    return out;
  },
});
