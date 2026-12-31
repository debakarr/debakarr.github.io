import { problem, at, cells, table, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Breadth-first search',
  title: 'Where does one level end?',
  intro: 'When a level starts, the queue holds <strong>exactly that level</strong>. Serve that many, no more.',
  hook: "Freeze the size, then serve the queue.",
  code: ['queue = deque([root])', 'while queue:', '    for _ in range(len(queue)):', '        node = queue.popleft(); level.append(node.val)', '        add its children to the queue', '    levels.append(level)', 'return levels'],
  quiz: { question: 'Why read len(queue) before serving?', options: ['It is faster', 'The queue grows while we serve', 'A deque needs it'], answer: 1, right: 'Correct. Children join at the back and must wait for the next round.', wrong: 'Not quite. What happens to the queue inside the loop?' },
  presets: [
    { label: '3 levels', t: [3, 9, 20, null, null, 15, 7], expect: [[3], [9, 20], [15, 7]] },
    { label: 'full tree', t: [1, 2, 3, 4, 5, 6, 7], expect: [[1], [2, 3], [4, 5, 6, 7]] },
  ],
  run({ t }: { t: (number | null)[] }, add) {
    let q = [0];
    const levels: number[][] = [];
    const done: Record<number, State> = {};
    const draw = (cur: number[] = []) => [tree('', t, { ...done, ...at('alt', ...q), ...at('on', ...cur) }), cells('queue', q.map((i) => t[i]), {}, { sub: false }), table('levels', levels.map((l, i) => [i, l.join(', ')]))];
    add(0, 'The root is waiting in the queue.', ...draw());
    while (q.length) {
      const size = q.length, level: number[] = [];
      add(2, `The queue holds ${size} node${size > 1 ? 's' : ''}. That is the whole level.`, ...draw());
      for (let k = 0; k < size; k++) {
        const i = q.shift()!;
        level.push(t[i]!);
        const kids = [2 * i + 1, 2 * i + 2].filter((c) => t[c] != null);
        q.push(...kids);
        add(4, `Serve ${t[i]}. ${kids.length ? `Its children ${kids.map((c) => t[c]).join(' and ')} join at the back.` : 'It has no children.'}`, ...draw([i]));
        done[i] = 'ok';
      }
      levels.push(level);
    }
    add(6, `The queue is empty after ${levels.length} levels.`, ...draw());
    return levels;
  },
});
