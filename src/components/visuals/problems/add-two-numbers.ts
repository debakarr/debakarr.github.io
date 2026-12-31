import { problem, at, chain, vars } from '../kit.ts';

export default problem({
  kicker: 'Linked list',
  title: 'What goes to the next digit?',
  intro: 'The <strong>ones</strong> come first. Add both digits and the carry, keep the last digit.',
  hook: "Add like on paper, carry to the next.",
  code: ['carry = 0', 'while l1 or l2 or carry:', '    total = digit of l1 + digit of l2 + carry', '    carry, digit = divmod(total, 10)', '    append digit to the result', 'return dummy.next'],
  quiz: { question: 'How large can the carry get?', options: ['1', '9', '10'], answer: 0, right: 'Correct. 9 + 9 + 1 = 19 is the most possible.', wrong: 'Not quite. What is the largest total of two digits and a carry?' },
  presets: [
    { label: '342 + 465', a: [2, 4, 3], b: [5, 6, 4], expect: [7, 0, 8] },
    { label: '999 + 1', a: [9, 9, 9], b: [1], expect: [0, 0, 0, 1] },
  ],
  run({ a, b }: { a: number[]; b: number[] }, add) {
    const out: number[] = [];
    let carry = 0;
    const draw = (i: number) => [chain('l1', a, (k) => (k === i ? 'on' : k < i ? 'out' : '')), chain('l2', b, (k) => (k === i ? 'on' : k < i ? 'out' : '')), out.length ? chain('result', out, at('ok', out.length - 1), { end: '' }) : '', vars({ carry })];
    add(0, 'Start with the ones. No carry yet.', ...draw(0));
    for (let i = 0; i < a.length || i < b.length || carry; i++) {
      const x = a[i] ?? 0, y = b[i] ?? 0, old = carry, t = x + y + old;
      carry = Math.floor(t / 10); out.push(t % 10);
      add(4, i >= a.length && i >= b.length ? `No digits left, but a carry of ${old}. It becomes the last digit.` : `${x} + ${y}${old ? ` + ${old}` : ''} = ${t}. Write ${t % 10}${carry ? ', carry 1' : ''}.`, ...draw(i));
    }
    add(5, `Read backwards: ${[...out].reverse().join('')}.`, ...draw(99));
    return out;
  },
});
