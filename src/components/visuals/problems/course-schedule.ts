import { problem, at, cells, graph, type State, type GraphShape } from '../kit.ts';

export default problem({
  kicker: 'Topological order',
  title: 'Which course can you take right now?',
  intro: 'The number beside each course is how many prerequisites are <strong>still open</strong>.',
  hook: "Take what waits for nothing.",
  code: ['waiting[course] = number of open prerequisites', 'free = all courses with waiting == 0', 'while free:', '    done = free.popleft(); taken += 1', '    for course in unlocks[done]: waiting[course] -= 1', '        if waiting[course] == 0: free.append(course)', 'return taken == numCourses'],
  quiz: { question: 'The queue is empty but 3 courses remain. What does it mean?', options: ['A bug', 'They need each other in a circle', 'They need nothing'], answer: 1, right: 'Correct. Each of them waits for another one of them.', wrong: 'Not quite. If one needed nothing, it would be in the queue.' },
  presets: [
    { label: 'possible', n: 5, pre: [[1, 0], [2, 0], [3, 1], [3, 2], [4, 3]], expect: true },
    { label: 'a circle', n: 5, pre: [[1, 0], [2, 1], [3, 2], [1, 3], [4, 3]], expect: false },
  ],
  run({ n, pre }: { n: number; pre: [number, number][] }, add) {
    const pos: Record<string, [number, number]> = { 0: [3, 9], 1: [12, 4], 2: [12, 15], 3: [21, 9], 4: [30, 9] };
    const wait = Array(n).fill(0);
    pre.forEach(([c]) => wait[c]++);
    const taken: number[] = [];
    let q = wait.flatMap((w, i) => (w ? [] : [i]));
    const draw = (cur = -1) => {
      const shape: GraphShape = { nodes: pos, edges: pre.map(([c, b]) => [b, c]), directed: true };
      const left = taken.length < n && !q.length && cur < 0;
      const m = Object.fromEntries(wait.map((_, i) => [i, taken.includes(i) ? 'ok' : q.includes(i) ? 'alt' : left ? 'bad' : ''])) as Record<string, State>;
      return [graph('courses', shape, { ...m, ...at('on', cur) }, { tags: Object.fromEntries(wait.map((w, i) => [i, taken.includes(i) ? '✓' : w])) }), cells('free', q, () => 'alt', { sub: false })];
    };
    add(1, `Free from the start: ${q.join(', ')}.`, ...draw());
    while (q.length) {
      const d = q.shift()!;
      taken.push(d);
      const next = pre.filter(([, b]) => b === d).map(([c]) => c);
      next.forEach((c) => { if (--wait[c] === 0) q.push(c); });
      const un = next.filter((c) => !wait[c]);
      add(4, `Take ${d}. ${next.length ? `${next.join(' and ')} wait${next.length > 1 ? '' : 's'} for one less. ${un.length ? `Free now: ${un.join(', ')}.` : 'Nothing new is free.'}` : 'Nobody was waiting for it.'}`, ...draw(d));
    }
    const ok = taken.length === n;
    add(6, ok ? `All ${n} courses taken. Return True.` : `Stuck after ${taken.length} of ${n}. The red ones wait for each other. Return False.`, ...draw());
    return ok;
  },
});
