import { problem, cells, grid } from '../kit.ts';

export default problem({
  kicker: 'Interval DP',
  title: 'Which balloon bursts last?',
  intro: 'The last one between two <strong>walls</strong> has only those walls as neighbours.',
  hook: "Which one bursts last?",
  code: ['walls = [1] + nums + [1]', 'for gap in range(2, n):  # narrow gaps first', '    for lo in range(n - gap): hi = lo + gap', '        for k between lo and hi (bursts last):', '            best[lo][k] + lo * k * hi + best[k][hi]', 'return best[0][n - 1]'],
  quiz: { question: 'Between the walls 3 and 8, the 5 bursts last. What does it earn itself?', options: ['5', '120', '15'], answer: 1, right: 'Correct. Everything else in between has gone: 3 × 5 × 8.', wrong: 'Not quite. Who stands next to it when it is the last one?' },
  presets: [
    { label: '3 1 5 8', nums: [3, 1, 5, 8], expect: 167 },
    { label: '2 4 3', nums: [2, 4, 3], expect: 33 },
  ],
  run({ nums }: { nums: number[] }, add) {
    const w = [1, ...nums, 1], n = w.length;
    const best: (number | string)[][] = w.map((_, i) => w.map((_, j) => (j - i === 1 ? 0 : '')));
    const draw = (lo = -9, hi = -9, k = -9) => [cells('walls and balloons', w, (i) => (i === k ? 'on' : i === lo || i === hi ? 'alt' : i > lo && i < hi ? '' : lo < 0 ? '' : 'out')), grid('best(lo, hi)', best.map((r) => r.slice(1)).slice(0, -1), (r, c) => (r === lo && c + 1 === hi ? 'ok' : (r === lo && c + 1 === k) || (r === k && c + 1 === hi) ? 'on' : ''), { rowHead: w.slice(0, -1).map((_, i) => `lo ${i}`), colHead: w.slice(1).map((_, i) => `${i + 1}`) })];
    add(0, 'Put a 1 at each end as a wall. Neighbouring walls have nothing between them: 0.', ...draw());
    for (let g = 2; g < n; g++) for (let lo = 0; lo + g < n; lo++) {
      const hi = lo + g;
      let top = -1, pick = 0;
      for (let k = lo + 1; k < hi; k++) { const v = +best[lo][k] + w[lo] * w[k] * w[hi] + +best[k][hi]; if (v > top) { top = v; pick = k; } }
      best[lo][hi] = top;
      add(4, g === 2 ? `Only ${w[pick]} is between positions ${lo} and ${hi}: ${w[lo]} × ${w[pick]} × ${w[hi]} = ${top}.` : `Between positions ${lo} and ${hi}, it is best if ${w[pick]} bursts last: ${best[lo][pick]} + ${w[lo]} × ${w[pick]} × ${w[hi]} + ${best[pick][hi]} = ${top}.`, ...draw(lo, hi, pick));
    }
    const r = +best[0][n - 1];
    add(5, `Between the outer walls lie all the balloons: ${r}.`, ...draw());
    return r;
  },
});
