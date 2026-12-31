import { problem, cells, chain } from '../kit.ts';

export default problem({
  kicker: 'Reservoir sampling',
  title: 'Should the new one take over?',
  intro: 'Item number k replaces the kept one with a chance of <strong>1 in k</strong>. You never need to know the length.',
  hook: "The k-th item takes over with a chance of 1 in k.",
  code: ['kept, node, seen = 0, head, 0', 'while node:', '    seen += 1', '    if random.randrange(seen) == 0:', '        kept = node.val', '    node = node.next', 'return kept'],
  quiz: { question: 'With what chance does item number 5 take over?', options: ['1/2', '1/5', '4/5'], answer: 1, right: 'Correct. Then all five have the same chance.', wrong: 'Not quite. After five items, each should have the same probability.' },
  presets: [
    { label: 'swap twice', list: [7, 3, 9, 4], rolls: [0, 0, 2, 1], expect: 3 },
    { label: 'last one wins', list: [5, 8, 6], rolls: [0, 1, 0], expect: 6 },
  ],
  run({ list, rolls }: { list: number[]; rolls: number[] }, add) {
    let kept = -1;
    const draw = (i: number, k = i + 1) => [
      chain('the stream', list, (j) => (j === kept ? 'ok' : j === i ? 'on' : j > i ? 'out' : ''), { tags: kept >= 0 ? { [kept]: 'kept' } : {}, end: '…' }),
      cells('chance of being the kept one', list.map((_, j) => (j < k && k > 0 ? `1/${k}` : '')), (j) => (j < k ? 'alt' : 'out'), { sub: (j) => String(list[j]) }),
    ];
    add(0, 'Nothing seen yet. Nobody knows how many will come.', ...draw(-1, 0));
    list.forEach((v, i) => {
      if (rolls[i] === 0) kept = i;
      const range = i ? `Draw from 0 to ${i}: ${rolls[i]}.` : 'The first one is always kept.';
      add(rolls[i] === 0 ? 4 : 3, i ? `${range} ${rolls[i] === 0 ? `${v} takes over.` : `No swap. ${list[kept]} stays.`} All ${i + 1} now have a chance of 1/${i + 1}.` : range, ...draw(i));
    });
    add(6, `The stream has ended. Return ${list[kept]}.`, ...draw(list.length - 1));
    return list[kept];
  },
});
