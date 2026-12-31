import { problem, ptr, bars, vars } from '../kit.ts';

export default problem({
  kicker: 'Two pointers',
  title: 'Which side decides the water level?',
  intro: 'The side with the <strong>lower</strong> highest wall is certain already. Settle a spot there.',
  hook: "The lower side can be settled.",
  code: ['left, right = 0, len(height) - 1', 'wall_left / wall_right = highest wall seen on each side', 'if wall_left <= wall_right:', '    water += wall_left - height[left]; left += 1', 'else:', '    water += wall_right - height[right]; right -= 1', 'return water'],
  quiz: { question: 'Highest left 4, highest right 6, own height 1. Water here?', options: ['3', '5', '2'], answer: 0, right: 'Correct. The lower wall counts: 4 − 1.', wrong: 'Not quite. Above 4 it runs off to the left.' },
  presets: [
    { label: 'small valley', h: [4, 2, 0, 3, 2, 5], expect: 9 },
    { label: 'two pools', h: [0, 2, 0, 3, 1, 0, 1, 3, 2, 1, 2], expect: 10 },
    { label: 'nothing stays', h: [1, 2, 3, 2, 1], expect: 0 },
  ],
  run({ h }: { h: number[] }, add) {
    let l = 0, r = h.length - 1, wl = 0, wr = 0, water = 0;
    const wet = h.map(() => 0);
    const draw = (i = -1) => [bars('height', h, (k) => (k === i ? 'on' : k < l || k > r ? 'ok' : ''), { water: wet, tags: l <= r ? ptr({ L: l, R: r }) : {} }), vars({ wall_left: wl, wall_right: wr, water })];
    add(0, 'One finger on each end.', ...draw());
    while (l <= r) {
      wl = Math.max(wl, h[l]); wr = Math.max(wr, h[r]);
      const left = wl <= wr, i = left ? l : r, w = (left ? wl : wr) - h[i];
      wet[i] = w; water += w;
      add(left ? 3 : 5, `The ${left ? 'left' : 'right'} wall is ${wl === wr ? 'not higher' : 'lower'} (${left ? `${wl} against ${wr}` : `${wr} against ${wl}`}). ${w ? `${left ? wl : wr} − ${h[i]} = ${w} unit${w > 1 ? 's' : ''} of water.` : 'No water on this spot.'}`, ...draw(i));
      if (left) l++; else r--;
    }
    add(6, `${water} units stay.`, ...draw());
    return water;
  },
});
