import { problem, at, ptr, chain, type State } from '../kit.ts';

export default problem({
  kicker: 'Linked list surgery',
  title: 'How do you walk a one-way list from the back?',
  intro: 'Split it in two, <strong>reverse</strong> the second half, then take from each in turn.',
  hook: "Halve, reverse, zip.",
  code: ['slow, fast = head, head  # find the middle', 'while fast.next and fast.next.next: slow, fast = ...', 'cut after slow', 'reverse the second half', 'while second: put one from second after one from first'],
  quiz: { question: 'What happens if you forget to cut after the middle?', options: ['Nothing', 'You create a loop', 'You lose the first node'], answer: 1, right: 'Correct. The front half would still point into the reversed half.', wrong: 'Not quite. Where does the last node of the front half still point?' },
  presets: [
    { label: '5 nodes', a: [1, 2, 3, 4, 5], expect: [1, 5, 2, 4, 3] },
    { label: '6 nodes', a: [1, 2, 3, 4, 5, 6], expect: [1, 6, 2, 5, 3, 4] },
  ],
  run({ a }: { a: number[] }, add) {
    let s = 0, f = 0;
    const list = (m: Record<number, State> = {}) => chain('list', a, m, { tags: ptr({ slow: s, fast: f }), keys: a });
    add(0, 'Both pointers start at the head.', list(at('on', 0)));
    while (f + 2 < a.length) { s++; f += 2; add(1, 'Slow moves one, fast moves two.', list({ ...at('alt', f), ...at('on', s) })); }
    const one = a.slice(0, s + 1), two = a.slice(s + 1);
    add(2, `Fast is at the end, so slow is in the middle. Cut after ${a[s]}.`, chain('first', one, {}, { keys: one }), chain('second', two, () => 'alt', { keys: two }));
    two.reverse();
    add(3, 'Reverse the second half. Now the last node is in front.', chain('first', one, {}, { keys: one }), chain('second', two, () => 'alt', { keys: two }));
    const out: number[] = [];
    for (let i = 0; i < two.length; i++) {
      out.push(one[i], two[i]);
      add(4, `Take ${one[i]} from the first half, then ${two[i]} from the second.`, chain('result', out, at('ok', out.length - 1, out.length - 2), { keys: out, end: '' }), chain('first', one.slice(i + 1), {}, { keys: one.slice(i + 1) }), chain('second', two.slice(i + 1), () => 'alt', { keys: two.slice(i + 1) }));
    }
    out.push(...one.slice(two.length));
    add(4, 'Second is empty. Whatever is left of the first half is already in place.', chain('result', out, () => 'ok', { keys: out }));
    return out;
  },
});
