import { problem, cells, grid, vars } from '../kit.ts';

export default problem({
  kicker: 'Shrinking borders',
  title: 'Which wall moves next?',
  intro: 'Read one edge, then move that <strong>wall</strong> inward. What is left is always a rectangle.',
  hook: "Read along a wall, then move it in.",
  code: ['while top <= bottom and left <= right:', '    read the top row; top += 1', '    read the right column; right -= 1', '    if top <= bottom: read the bottom row backwards; bottom -= 1', '    if left <= right: read the left column upwards; left += 1', 'return out'],
  quiz: { question: 'One row is left. What happens without the extra check?', options: ['It is read twice', 'It is skipped', 'Nothing'], answer: 0, right: 'Correct. Once forwards as the top row, once backwards as the bottom row.', wrong: 'Not quite. The top row and the bottom row are then the same row.' },
  presets: [
    { label: '3 × 3', m: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], expect: [1, 2, 3, 6, 9, 8, 7, 4, 5] },
    { label: '3 × 4', m: [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]], expect: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7] },
  ],
  run({ m }: { m: number[][] }, add) {
    let t = 0, b = m.length - 1, l = 0, r = m[0].length - 1;
    const out: number[] = [];
    const show = (code: number, text: string, now: number[]) => { out.push(...now); add(code, text, grid('', m, (y, x) => (now.includes(m[y][x]) ? 'on' : out.includes(m[y][x]) ? 'out' : '')), cells('out', out, (i) => (i >= out.length - now.length ? 'on' : ''), { sub: false }), vars({ top: t, bottom: b, left: l, right: r })); };
    show(0, 'The four walls stand round the whole matrix.', []);
    while (t <= b && l <= r) {
      let now = m[t].slice(l, r + 1); t++;
      show(1, 'Read the top row from left to right. The top wall moves down.', now);
      now = m.slice(t, b + 1).map((x) => x[r]); r--;
      if (now.length) show(2, 'Read the right column downwards. The right wall moves in.', now);
      if (t <= b) { now = m[b].slice(l, r + 1).reverse(); b--; if (now.length) show(3, 'Read the bottom row backwards. The bottom wall moves up.', now); }
      if (l <= r) { now = m.slice(t, b + 1).map((x) => x[l]).reverse(); l++; if (now.length) show(4, 'Read the left column upwards. The left wall moves in.', now); }
    }
    show(5, 'The walls have met. Nothing is left.', []);
    return out;
  },
});
