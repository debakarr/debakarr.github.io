import { problem, at, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Dynamic programming',
  title: 'What does the circle change?',
  intro: 'The ends are neighbours, so <strong>one of them stays out</strong>. Try both ways.',
  hook: "Leave out the first, then leave out the last.",
  code: ['if len(nums) == 1: return nums[0]', 'a = street(nums[1:])   # without the first', 'b = street(nums[:-1])  # without the last', 'return max(a, b)'],
  quiz: { question: 'Which plans do the two runs cover together?', options: ['All allowed ones', 'Only those with one end robbed', 'All, even forbidden ones'], answer: 0, right: 'Correct. Even a plan that skips both ends is covered, twice.', wrong: 'Not quite. What about plans that rob neither end?' },
  presets: [
    { label: '2 3 2', nums: [2, 3, 2], expect: 3 },
    { label: '4 1 2 7 5', nums: [4, 1, 2, 7, 5], expect: 11 },
    { label: 'one house', nums: [6], expect: 6 },
  ],
  run({ nums }: { nums: number[] }, add) {
    const n = nums.length;
    if (n === 1) { add(0, 'Only one house. It has no neighbour, so rob it.', cells('money', nums, at('on', 0))); add(0, `The answer is ${nums[0]}.`, cells('money', nums, at('ok', 0))); return nums[0]; }
    const res: number[] = [];
    [[1, n, 1, 'first'], [0, n - 1, 2, 'last']].forEach(([lo, hi, code, name]) => {
      const best: (number | string)[] = nums.map(() => '');
      const out = name === 'first' ? 0 : n - 1;
      const draw = (i: number) => [cells('money (in a circle)', nums, { ...at('out', out), ...at('on', i) }), cells('best up to here', best, { ...at('out', out), ...at('ok', i) }, { sub: false })];
      add(+code, `Leave out the ${name} house. The rest is a straight street.`, ...draw(-1));
      let two = 0, one = 0;
      for (let i = +lo; i < +hi; i++) {
        const now = Math.max(one, two + nums[i]);
        best[i] = now;
        add(+code, `max(${nums[i]} + ${two}, ${one}) = ${now}.`, ...draw(i));
        [two, one] = [one, now];
      }
      res.push(one);
    });
    add(3, `Without the first: ${res[0]}. Without the last: ${res[1]}. The larger one wins.`, cells('money (in a circle)', nums), vars({ answer: Math.max(...res) }));
    return Math.max(...res);
  },
});
