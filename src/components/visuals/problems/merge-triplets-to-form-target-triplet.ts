import { problem, cells, grid } from '../kit.ts';

export default problem({
  kicker: 'Greedy filter',
  title: 'Which triplets may you never touch?',
  intro: 'A number <strong>above the target</strong> can never be removed again. All other triplets are harmless.',
  hook: "Drop what overshoots, then look for each number.",
  code: ['hit = set()', 'for triplet in triplets:', '    if any number is above the target: skip it', '    remember the positions where it equals the target', 'return len(hit) == 3'],
  quiz: { question: 'Target [4, 4, 4]. Is [4, 4, 5] useful?', options: ['Yes, two numbers fit', 'No'], answer: 1, right: 'Correct. The 5 could never be removed.', wrong: 'Not quite. What happens to the last position when you merge it?' },
  presets: [
    { label: 'possible', t: [[2, 5, 3], [1, 8, 4], [1, 7, 5]], target: [2, 7, 5], expect: true },
    { label: 'the only 5 is spoiled', t: [[3, 4, 5], [4, 5, 6]], target: [3, 2, 5], expect: false },
    { label: 'three helpers', t: [[2, 1, 1], [1, 3, 2], [1, 1, 4]], target: [2, 3, 4], expect: true },
  ],
  run({ t, target }: { t: number[][]; target: number[] }, add) {
    const hit = new Set<number>(), used: number[] = [], bad: number[] = [];
    const draw = (cur = -1) => [grid('triplets', t, (r, c) => (bad.includes(r) ? (t[r][c] > target[c] ? 'bad' : 'out') : used.includes(r) && t[r][c] === target[c] ? 'ok' : r === cur ? 'on' : ''), { rowHead: t.map((_, i) => `${i}`) }), cells('target', target, (i) => (hit.has(i) ? 'ok' : ''), { sub: (i) => (hit.has(i) ? '✓' : '?') })];
    add(0, 'No number of the target has been hit yet.', ...draw());
    t.forEach((x, r) => {
      const over = x.findIndex((v, i) => v > target[i]);
      if (over >= 0) { bad.push(r); add(2, `[${x}]: ${x[over]} is above ${target[over]}. Never use it.`, ...draw(r)); return; }
      used.push(r);
      const now = x.flatMap((v, i) => (v === target[i] ? [i] : []));
      now.forEach((i) => hit.add(i));
      add(3, `[${x}] is harmless. ${now.length ? `It brings ${now.map((i) => target[i]).join(' and ')}.` : 'It hits nothing, but does no harm.'}`, ...draw(r));
    });
    const ok = hit.size === 3;
    add(4, ok ? 'All three numbers were hit. Merge the harmless ones: return True.' : `${target.filter((_, i) => !hit.has(i)).join(' and ')} can't be reached. Return False.`, ...draw());
    return ok;
  },
});
