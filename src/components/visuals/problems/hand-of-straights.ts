import { problem, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Greedy',
  title: 'Which card has no choice?',
  intro: 'The <strong>smallest</strong> card left must start a group. The rest of the group follows from it.',
  hook: "The smallest card must start a group.",
  code: ['if len(hand) % groupSize: return False', 'left = Counter(hand)', 'for card in sorted(left):', '    groups = left[card]', '    for nxt in range(card, card + groupSize):', '        if left[nxt] < groups: return False', '        left[nxt] -= groups'],
  quiz: { question: 'The smallest card, 4, occurs twice. Group size 3. What do you need?', options: ['Two 5s and two 6s', 'One 5 and one 6', 'Another 4'], answer: 0, right: 'Correct. Both 4s start a group of their own.', wrong: 'Not quite. Can both 4s be in the same group?' },
  presets: [
    { label: 'three groups', hand: [1, 2, 3, 6, 2, 3, 4, 7, 8], g: 3, expect: true },
    { label: 'gap', hand: [1, 2, 3, 4, 6, 7], g: 3, expect: false },
    { label: 'doubles', hand: [3, 3, 4, 4], g: 2, expect: true },
  ],
  run({ hand, g }: { hand: number[]; g: number }, add) {
    const keys = [...new Set(hand)].sort((a, b) => a - b);
    const left: Record<number, number> = {};
    hand.forEach((c) => (left[c] = (left[c] ?? 0) + 1));
    const made: string[] = [];
    const draw = (group: number[] = [], bad = -1) => [cells('cards left (small: how many)', keys, (i) => (keys[i] === bad ? 'bad' : group.includes(keys[i]) ? 'on' : left[keys[i]] ? '' : 'out'), { sub: (i) => `× ${left[keys[i]]}` }), vars({ groups: made.join('  ') || 'none' })];
    add(1, `${hand.length} cards make ${hand.length / g} groups of ${g}. Count each card.`, ...draw());
    for (const c of keys) {
      const k = left[c];
      if (!k) continue;
      const need = Array.from({ length: g }, (_, i) => c + i);
      add(3, `The smallest card left is ${c}${k > 1 ? `, ${k} times` : ''}. It must start ${k > 1 ? `${k} groups` : 'a group'}: ${need.join(', ')}.`, ...draw(need));
      const miss = need.find((x) => (left[x] ?? 0) < k);
      if (miss !== undefined) { add(5, `There ${left[miss] ? 'are not enough' : 'is no'} ${miss}. Return False.`, ...draw(need, miss)); return false; }
      need.forEach((x) => (left[x] -= k));
      for (let i = 0; i < k; i++) made.push(`[${need}]`);
      add(6, 'All there. Take them away.', ...draw());
    }
    add(6, 'No card is left. Return True.', ...draw());
    return true;
  },
});
