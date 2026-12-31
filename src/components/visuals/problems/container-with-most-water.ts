import { problem, ptr, bars, vars } from '../kit.ts';

export default problem({
  kicker: 'Two pointers',
  title: 'Which wall is holding the water down?',
  intro: 'The two <strong>highlighted walls</strong> hold the water. Its level is set by the shorter one.',
  hook: "Move the shorter wall.",
  code: ['left, right, best = 0, len(height) - 1, 0', 'while left < right:', '    best = max(best, min(height[left], height[right]) * (right - left))', '    if height[left] < height[right]: left += 1', '    else: right -= 1', 'return best'],
  quiz: { question: 'Why never move the taller wall?', options: ['The shorter one still limits the water', 'It would be slower', 'It might be the tallest'], answer: 0, right: 'Correct. Less width and the same limit can never hold more.', wrong: 'Not quite. Think about what sets the water level after the move.' },
  presets: [
    { label: 'classic', h: [1, 8, 6, 2, 5, 4, 8, 3, 7], expect: 49 },
    { label: 'low edges', h: [1, 2, 9, 9, 2, 1], expect: 9 },
    { label: 'two walls', h: [4, 3], expect: 3 },
  ],
  run({ h }, add) {
    let l = 0, r = h.length - 1, best = 0;
    const draw = (l: number, r: number) => bars('height', h, (i) => (i === l || i === r ? 'on' : i < l || i > r ? 'out' : ''), { tags: ptr({ L: l, R: r }) });
    add(0, 'Start with the widest pair there is.', draw(l, r), vars({ best }));
    while (l < r) {
      const area = Math.min(h[l], h[r]) * (r - l);
      best = Math.max(best, area);
      add(2, `min(${h[l]}, ${h[r]}) × ${r - l} = ${area}. Best so far: ${best}.`, draw(l, r), vars({ area, best }));
      if (h[l] < h[r]) { l++; add(3, `Left wall ${h[l - 1]} is shorter, so move left.`, draw(l, r), vars({ best })); }
      else { r--; add(4, `Right wall ${h[r + 1]} is not taller, so move right.`, draw(l, r), vars({ best })); }
    }
    add(5, `The pointers met. The answer is ${best}.`, draw(l, r), vars({ best }));
    return best;
  },
});
