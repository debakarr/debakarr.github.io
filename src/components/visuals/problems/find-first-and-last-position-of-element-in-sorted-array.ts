import { problem, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Binary search for a border',
  title: 'Where does "at least x" begin?',
  intro: 'Search for the <strong>border</strong> twice: for target, and for target + 1. In between lies the answer.',
  hook: "Search for the borders, not for the number.",
  code: ['low, high = 0, len(nums)', 'while low < high:', '    if nums[mid] < x: low = mid + 1', '    else: high = mid', 'start = first_at_least(target)', 'end = first_at_least(target + 1) - 1'],
  quiz: { question: 'nums[mid] is exactly x. What now?', options: ['Stop, found it', 'high = mid'], answer: 1, right: 'Correct. There could be another one further left.', wrong: 'Not quite. Is it certain that this is the first?' },
  presets: [
    { label: 'target 8', nums: [5, 7, 7, 8, 8, 10], target: 8, expect: [3, 4] },
    { label: 'missing', nums: [5, 7, 7, 8, 8, 10], target: 6, expect: [-1, -1] },
    { label: 'all equal', nums: [2, 2, 2, 2], target: 2, expect: [0, 3] },
  ],
  run({ nums, target }: { nums: number[]; target: number }, add) {
    const found: Record<string, number> = {};
    const search = (x: number) => {
      let lo = 0, hi = nums.length;
      const draw = (mid = -1) => [cells(`first number that is at least ${x}`, nums, (i) => (i === mid ? 'on' : i < lo ? 'out' : i >= hi ? 'ok' : '')), vars({ low: lo, high: hi, ...found })];
      add(0, `Look for the first number that is at least ${x}.`, ...draw());
      while (lo < hi) {
        const mid = (lo + hi) >> 1, small = nums[mid] < x, view = draw(mid);
        if (small) lo = mid + 1; else hi = mid;
        add(small ? 2 : 3, small ? `${nums[mid]} is smaller than ${x}. The border is further right.` : `${nums[mid]} is at least ${x}. The border is here or further left.`, ...view);
      }
      return { lo, view: draw };
    };
    const a = search(target);
    found.start = a.lo;
    add(4, `The border is at ${a.lo}${a.lo === nums.length ? ', behind the end' : ''}.`, ...a.view());
    const b = search(target + 1);
    found.end = b.lo - 1;
    const ok = found.start <= found.end;
    add(5, ok ? `The border is at ${b.lo}, so the last ${target} is at ${found.end}.` : `The border is at ${b.lo} again. There is nothing in between: ${target} is missing.`, cells('answer', nums, (i) => (ok && i >= found.start && i <= found.end ? 'ok' : 'out')), vars(found));
    return ok ? [found.start, found.end] : [-1, -1];
  },
});
