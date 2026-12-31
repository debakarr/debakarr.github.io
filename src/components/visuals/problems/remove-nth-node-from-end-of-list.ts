import { problem, at, ptr, chain, type State } from '../kit.ts';

export default problem({
  kicker: 'Two pointers',
  title: 'How do you count from an end you cannot see?',
  intro: 'Keep the pointers <strong>n + 1 apart</strong>. When front falls off, back stands just before the target.',
  hook: "Give one pointer a head start.",
  code: ['front = back = dummy', 'for _ in range(n + 1): front = front.next', 'while front: front, back = front.next, back.next', 'back.next = back.next.next', 'return dummy.next'],
  quiz: { question: 'Why a gap of n + 1 and not n?', options: ['To stop before the target', 'Lists start at 0', 'To skip the dummy'], answer: 0, right: 'Correct. To unlink a node you must stand on the one before it.', wrong: 'Not quite. Which node has its next pointer changed?' },
  presets: [
    { label: 'n = 2', a: [1, 2, 3, 4, 5], n: 2, expect: [1, 2, 3, 5] },
    { label: 'remove the head', a: [1, 2, 3], n: 3, expect: [2, 3] },
  ],
  run({ a, n }: { a: number[]; n: number }, add) {
    const list = ['•', ...a];
    let f = 0, b = 0;
    const draw = (m: Record<number, State> = {}) => chain('list', list, { ...at('on', b), ...at('alt', f), ...m }, { tags: f >= list.length ? { ...ptr({ back: b }) } : ptr({ back: b, front: f }) });
    add(0, 'Both start on the dummy • in front of the head.', draw());
    for (let k = 0; k <= n; k++) { f++; add(1, `Head start, step ${k + 1} of ${n + 1}.`, draw()); }
    while (f < list.length) { f++; b++; add(2, f < list.length ? 'Move both. The gap stays the same.' : 'Front fell off the end. Stop.', draw()); }
    const gone = list[b + 1];
    add(3, `Back is right before ${gone}. Point it past ${gone}.`, draw(at('bad', b + 1)));
    const out = a.filter((_, i) => i !== b);
    add(4, `${gone} is out of the list.`, chain('answer', out, () => 'ok'));
    return out;
  },
});
