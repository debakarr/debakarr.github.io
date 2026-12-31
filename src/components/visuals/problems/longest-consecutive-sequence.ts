import { problem, at, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Hash set',
  title: 'Is this number the start of a run?',
  intro: 'A number starts a run only if the one <strong>just below it</strong> is missing.',
  hook: "Only count from the start of a run.",
  code: ['seen = set(nums)', 'for num in seen:', '    if num - 1 in seen: continue', '    while end + 1 in seen: end += 1', '    best = max(best, end - num + 1)', 'return best'],
  quiz: { question: 'Why is the while loop not O(n²)?', options: ['Sets are fast', 'Each run is walked once, from its start', 'The array is sorted'], answer: 1, right: 'Correct. Middle numbers are skipped, so no run is walked twice.', wrong: 'Not quite. A set makes one lookup fast. What limits how many we do?' },
  presets: [
    { label: '100 4 200 1 3 2', nums: [100, 4, 200, 1, 3, 2], expect: 4 },
    { label: 'two runs', nums: [9, 1, 8, 2, 7, 5, 6], expect: 5 },
  ],
  run({ nums }: { nums: number[] }, add) {
    const seen = [...new Set(nums)];
    const has = new Set(nums);
    let best = 0;
    const draw = (marks: Record<number, State>) => cells('seen', seen, (i) => marks[seen[i]] ?? '', { sub: false });
    add(0, 'Put every number in a set, so “does it exist?” is instant.', draw({}), vars({ best }));
    for (const n of seen) {
      if (has.has(n - 1)) { add(2, `${n}: ${n - 1} exists, so the run starts earlier. Skip.`, draw({ ...at('alt', n - 1), ...at('on', n) }), vars({ best })); continue; }
      let e = n;
      while (has.has(e + 1)) e++;
      best = Math.max(best, e - n + 1);
      const run = Array.from({ length: e - n + 1 }, (_, k) => n + k);
      add(4, `${n}: ${n - 1} is missing, so a run starts here: ${run.join(', ')}. Length ${run.length}.`, draw(at('ok', ...run)), vars({ best }));
    }
    add(5, `The longest run has length ${best}.`, draw({}), vars({ best }));
    return best;
  },
});
