import { problem, at, ptr, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'Three steps',
  title: 'Which place can still grow?',
  intro: 'A <strong>falling</strong> end is as large as it can be. Raise the number <strong>before</strong> it a little and turn the end round.',
  hook: "Raise the last place that can still grow.",
  code: ['drop = the last place with nums[drop] < nums[drop + 1]', 'swap = the last number larger than nums[drop]', 'swap the two', 'turn everything after drop round'],
  quiz: { question: 'What comes after [1, 2, 3]?', options: ['[1, 3, 2]', '[2, 1, 3]', '[3, 2, 1]'], answer: 0, right: 'Correct. The change is as far back as possible.', wrong: 'Not quite. The 1 can stay in front.' },
  presets: [
    { label: '1 3 5 4 2', nums: [1, 3, 5, 4, 2], expect: [1, 4, 2, 3, 5] },
    { label: 'with a duplicate', nums: [2, 1, 5, 1], expect: [2, 5, 1, 1] },
    { label: 'the last one', nums: [3, 2, 1], expect: [1, 2, 3] },
  ],
  run({ nums }: { nums: number[] }, add) {
    const a = [...nums], keys = nums.map((_, i) => i), n = a.length;
    const draw = (marks: Record<number, State>, from = n, names: Record<string, number> = {}) => cells('nums', a, (i) => marks[i] ?? (i >= from ? 'ok' : ''), { keys: [...keys], tags: ptr(names) });
    add(0, 'Look from the right: how long does it only fall towards the end?', draw({}, n - 1));
    let d = n - 2;
    while (d >= 0 && a[d] >= a[d + 1]) { add(0, `${a[d]} is not smaller than ${a[d + 1]}. The end ${a.slice(d).join(', ')} is falling and can't grow.`, draw({}, d)); d--; }
    if (d >= 0) {
      add(0, `${a[d]} is smaller than ${a[d + 1]}. This place can still grow.`, draw(at('on', d), d + 1, { drop: d }));
      let s = n - 1;
      while (a[s] <= a[d]) s--;
      add(1, `The smallest number after it that is larger than ${a[d]}: ${a[s]}, the first one from the right.`, draw({ ...at('on', d), ...at('alt', s) }, d + 1, { drop: d, swap: s }));
      [a[d], a[s]] = [a[s], a[d]]; [keys[d], keys[s]] = [keys[s], keys[d]];
      add(2, 'Swap them. The end is still falling.', draw({ ...at('on', d), ...at('alt', s) }, d + 1));
    } else add(0, 'Everything is falling. This is the last arrangement.', draw({}, 0));
    a.push(...a.splice(d + 1).reverse()); keys.push(...keys.splice(d + 1).reverse());
    add(3, `Turn the end round, so that it is as small as possible: ${a.join(', ')}.`, draw(d >= 0 ? at('on', d) : {}, d + 1));
    return a;
  },
});
