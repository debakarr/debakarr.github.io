import { problem, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Backtracking with duplicates',
  title: 'Is this the twin of one I just tried?',
  intro: 'Every entry is used <strong>once</strong>. A twin is skipped if it is up for the <strong>same place</strong>.',
  hook: "Move on after each pick, skip its twins.",
  code: ['def pick(start, left):', '    if left == 0: found.append(path[:]); return', '    for i in range(start, len(candidates)):', '        if candidates[i] > left: break', '        if i > start and candidates[i] == candidates[i - 1]: continue', '        path.append(candidates[i]); pick(i + 1, left - candidates[i]); path.pop()'],
  quiz: { question: 'candidates = [1, 1], target = 2. Is [1, 1] found?', options: ['Yes', 'No, twins are skipped'], answer: 0, right: 'Correct. The second 1 is for another place.', wrong: 'Not quite. The skip rule is only about the same place: i > start.' },
  presets: [
    { label: '1 1 2 5 6 → 8', c: [1, 1, 2, 5, 6], target: 8, expect: [[1, 1, 6], [1, 2, 5], [2, 6]] },
    { label: '2 2 2 → 4', c: [2, 2, 2], target: 4, expect: [[2, 2]] },
  ],
  run({ c, target }: { c: number[]; target: number }, add) {
    const found: number[][] = [], path: number[] = [], used: number[] = [];
    const draw = (left: number, i = -1) => [cells('candidates', c, (k) => (k === i ? 'bad' : used.includes(k) ? (left ? 'on' : 'ok') : ''), { sub: false }), cells('path', path, () => (left ? '' : 'ok'), { sub: false }), vars({ left, found: found.map((f) => `[${f}]`).join(' ') || 'none' })];
    add(0, `Sorted. ${target} to pay.`, ...draw(target));
    const pick = (start: number, left: number) => {
      if (!left) { found.push([...path]); add(1, `${path.join(' + ')} = ${target}. Save it.`, ...draw(0)); return; }
      for (let i = start; i < c.length; i++) {
        if (c[i] > left) { add(3, `${c[i]} is too much for the ${left} left. Go back.`, ...draw(left, i)); return; }
        if (i > start && c[i] === c[i - 1]) { add(4, `Another ${c[i]} for the same place. Skip the twin.`, ...draw(left, i)); continue; }
        path.push(c[i]); used.push(i);
        if (left - c[i]) add(5, `Take ${c[i]}. ${left - c[i]} left.`, ...draw(left - c[i]));
        pick(i + 1, left - c[i]);
        path.pop(); used.pop();
      }
    };
    pick(0, target);
    add(2, `All choices tried. Found ${found.length}.`, ...draw(target));
    return found;
  },
});
