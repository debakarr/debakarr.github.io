import { problem, ptr, chain, type State } from '../kit.ts';

export default problem({
  kicker: 'Three tools',
  title: 'How do you read a list from the back?',
  intro: 'Find the <strong>middle</strong>, <strong>turn round</strong> the second half, then <strong>compare</strong> from both ends.',
  hook: "Middle, turn round, compare.",
  code: ['while fast and fast.next: slow + 1, fast + 2', 'turn round the list from slow on', 'while tail:', '    if head.val != tail.val: return False', '    head, tail = head.next, tail.next', 'return True'],
  quiz: { question: 'Five nodes. Where is slow when fast is at the end?', options: ['On the second', 'On the third', 'On the fourth'], answer: 1, right: 'Correct. Two steps for slow, four for fast.', wrong: 'Not quite. Fast goes from node 1 to node 5 in two moves.' },
  presets: [
    { label: '1 2 2 1', list: [1, 2, 2, 1], expect: true },
    { label: 'odd length', list: [3, 7, 5, 7, 3], expect: true },
    { label: 'not one', list: [1, 2, 3, 1], expect: false },
  ],
  run({ list }: { list: number[] }, add) {
    const n = list.length;
    let slow = 0, fast = 0;
    const walk = () => chain('list', list, (i) => (i === slow ? 'alt' : i === fast ? 'on' : ''), { tags: ptr(fast < n ? { slow, fast } : { slow }) });
    add(0, 'Both start at the front.', walk());
    while (fast < n && fast + 1 < n) { slow++; fast += 2; add(0, fast >= n - 1 ? 'fast is at the end. slow is in the middle.' : 'slow takes one step, fast takes two.', walk()); }
    const mid = slow, left = list.slice(0, mid), right = list.slice(mid).reverse();
    const halves = (i: number, m: State = 'on') => [chain('from the front', left, (k) => (k === i ? m : k < i ? 'ok' : ''), { end: '…' }), chain('from the back (turned round)', right, (k) => (k === i ? m : k < i ? 'ok' : ''))];
    add(1, 'Turn the second half round. Now it can be read from the back.', ...halves(-1));
    for (let i = 0; i < right.length; i++) {
      if (i >= left.length) { add(3, `${right[i]} is the middle. It is only compared with itself.`, ...halves(i)); break; }
      const ok = left[i] === right[i];
      add(ok ? 4 : 3, ok ? `${left[i]} = ${right[i]}. Go on.` : `${left[i]} is not ${right[i]}. Return False.`, ...halves(i, ok ? 'on' : 'bad'));
      if (!ok) return false;
    }
    add(5, 'Every pair matched. Return True.', ...halves(n));
    return true;
  },
});
