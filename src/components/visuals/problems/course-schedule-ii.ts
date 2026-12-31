import { problem, cells, graph, type State } from '../kit.ts';

export default problem({
  kicker: 'Topological order',
  title: 'Who has just become free?',
  intro: 'A course joins the order when its count of <strong>open prerequisites</strong> reaches 0.',
  hook: "Note the order in which they come free.",
  code: ['waiting[course] = number of open prerequisites', 'order = all courses with waiting == 0', 'for done in order:', '    for course in unlocks[done]:', '        waiting[course] -= 1', '        if waiting[course] == 0: order.append(course)', 'return order if complete else []'],
  quiz: { question: 'Can there be more than one right answer?', options: ['Yes', 'No'], answer: 0, right: 'Correct. If two are free at once, either may come first.', wrong: 'Not quite. What if two courses are free at the same time?' },
  presets: [
    { label: 'five courses', n: 5, pre: [[1, 0], [2, 0], [3, 1], [3, 2], [4, 3]], expect: [0, 1, 2, 3, 4] },
    { label: 'another start', n: 5, pre: [[0, 1], [0, 2], [2, 3], [1, 3], [3, 4]], expect: [4, 3, 2, 1, 0] },
    { label: 'a circle', n: 5, pre: [[1, 0], [2, 1], [3, 2], [1, 3], [4, 3]], expect: [] },
  ],
  run({ n, pre }: { n: number; pre: [number, number][] }, add) {
    const pos: Record<string, [number, number]> = { 0: [3, 9], 1: [12, 4], 2: [12, 15], 3: [21, 9], 4: [30, 9] };
    const wait = Array(n).fill(0);
    pre.forEach(([c]) => wait[c]++);
    const order: number[] = wait.flatMap((w, i) => (w ? [] : [i]));
    let k = 0;
    const draw = (cur = -1, stuck = false) => {
      const m = Object.fromEntries(wait.map((_, i) => [i, i === cur ? 'on' : order.indexOf(i) >= 0 ? (order.indexOf(i) < k ? 'ok' : 'alt') : stuck ? 'bad' : ''])) as Record<string, State>;
      return [graph('courses', { nodes: pos, edges: pre.map(([c, b]) => [b, c]), directed: true }, m, { tags: Object.fromEntries(wait.map((w, i) => [i, order.includes(i) ? '✓' : w])) }), cells('order', order, (i) => (order[i] === cur ? 'on' : i < k ? 'ok' : 'alt'), { sub: false })];
    };
    add(1, `Waiting for nothing: ${order.join(', ')}.`, ...draw());
    for (; k < order.length; ) {
      const d = order[k];
      const next = pre.filter(([, b]) => b === d).map(([c]) => c), un: number[] = [];
      next.forEach((c) => { if (--wait[c] === 0) { order.push(c); un.push(c); } });
      add(un.length ? 5 : 4, `Take ${d}. ${un.length ? `${un.join(' and ')} ${un.length > 1 ? 'are' : 'is'} free now and join${un.length > 1 ? '' : 's'} the order.` : next.length ? `${next.join(', ')} still wait${next.length > 1 ? '' : 's'} for something else.` : 'Nobody was waiting for it.'}`, ...draw(d));
      k++;
    }
    const ok = order.length === n;
    add(6, ok ? `All ${n} are in: ${order.join(', ')}.` : `Only ${order.length} of ${n}. The red ones wait in a circle. Return [].`, ...draw(-1, true));
    return ok ? order : [];
  },
});
