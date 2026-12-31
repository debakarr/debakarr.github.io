import { problem, at, cells, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Level order',
  title: 'Who stands at the end of this row?',
  intro: 'Go through the tree <strong>level by level</strong>. From the right you see the last node of each.',
  hook: "The last one of every level.",
  code: ['level = [root] if root else []', 'while level:', '    view.append(level[-1].val)', '    level = all children of level, left to right', 'return view'],
  quiz: { question: 'Can you see a node from the left half?', options: ['Never', 'Yes, if its level ends there'], answer: 1, right: 'Correct. If the left side is deeper, nobody stands in front of it.', wrong: 'Not quite. What if the right half is less deep?' },
  presets: [
    { label: 'hidden 5', t: [1, 2, 3, null, 5], expect: [1, 3, 5] },
    { label: 'deep left', t: [1, 2, 3, 4, null, null, 6, 7], expect: [1, 3, 6, 7] },
  ],
  run({ t }: { t: (number | null)[] }, add) {
    let level = [0];
    const view: number[] = [], seen: number[] = [], m: Record<number, State> = {};
    const draw = (now: number[]) => [tree('', t, { ...m, ...at('alt', ...now), ...at('ok', ...seen) }), cells('view', view, at('on', view.length - 1), { sub: false })];
    add(0, 'The first level is just the root.', ...draw(level));
    while (level.length) {
      const last = level[level.length - 1];
      seen.push(last); view.push(t[last]!);
      add(2, `Level ${view.length}: ${level.map((i) => t[i]).join(', ')}. ${level.length > 1 ? `${t[last]} stands at the end and hides the rest.` : `Only ${t[last]}, so you see it.`}`, ...draw(level));
      level.forEach((i) => (m[i] = 'out'));
      level = level.flatMap((i) => [2 * i + 1, 2 * i + 2]).filter((i) => t[i] != null);
    }
    add(4, `The view from the right: ${view.join(', ')}.`, ...draw([]));
    return view;
  },
});
