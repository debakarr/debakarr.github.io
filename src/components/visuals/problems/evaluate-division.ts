import { problem, at, graph, type State, type GraphShape } from '../kit.ts';

export default problem({
  kicker: 'Weighted graph',
  title: 'Is there a chain from one to the other?',
  intro: 'An equation is an <strong>edge in both directions</strong>. Multiply the factors along the path.',
  hook: "Divide along the path.",
  code: ['graph[a][b] = value; graph[b][a] = 1 / value', 'a letter is unknown: return -1', 'ratio = {start: 1}', 'reached the goal: return ratio[goal]', 'ratio[near] = ratio[here] * factor', 'no path: return -1'],
  quiz: { question: 'a / b = 4. What is b / a?', options: ['4', '0.25', '-4'], answer: 1, right: 'Correct. That is why each equation gives two edges.', wrong: 'Not quite. Swap the top and bottom of the fraction.' },
  presets: [
    { label: 'a / d', eq: [['a', 'b', 2], ['b', 'c', 3], ['d', 'c', 6]], q: ['a', 'd'], expect: 1 },
    { label: 'c / a', eq: [['a', 'b', 2], ['b', 'c', 4]], q: ['c', 'a'], expect: 0.125 },
    { label: 'no path', eq: [['a', 'b', 2], ['c', 'd', 5]], q: ['a', 'd'], expect: -1 },
  ],
  run({ eq, q }: { eq: [string, string, number][]; q: [string, string] }, add) {
    const spot: Record<string, [number, number]> = { a: [4, 5], b: [16, 5], c: [16, 15], d: [4, 15] };
    const names = [...new Set(eq.flatMap(([a, b]) => [a, b]))];
    const shape: GraphShape = { nodes: Object.fromEntries(names.map((n) => [n, spot[n]])), edges: eq.map(([a, b, v]) => [a, b, v]), directed: true };
    const [from, to] = q, ratio: Record<string, number> = {}, used: number[] = [];
    const draw = (here = '', m: State = 'on') => graph(`${from} divided by each letter`, shape, { ...at('ok', ...Object.keys(ratio)), ...(to in ratio ? {} : at('alt', to)), ...(here ? at(m, here) : {}) }, { tags: ratio, links: at('ok', ...used) });
    add(0, `Each arrow is a known division. Against the arrow, use 1 / value. Asked: ${from} / ${to}.`, draw());
    ratio[from] = 1;
    add(2, `${from} / ${from} = 1.`, draw(from));
    const queue = [from];
    while (queue.length) {
      const here = queue.shift()!;
      if (here === to) { add(3, `${to} is reached: ${from} / ${to} = ${ratio[to]}.`, draw(to, 'ok')); return ratio[to]; }
      eq.forEach(([a, b, v], i) => {
        const near = a === here ? b : b === here ? a : '';
        if (!near || near in ratio) return;
        ratio[near] = ratio[here] * (a === here ? v : 1 / v);
        ratio[near] = Math.round(ratio[near] * 1e6) / 1e6;
        used.push(i); queue.push(near);
        add(4, `From ${here} to ${near}: ${ratio[here]} × ${a === here ? v : `1/${v}`} = ${ratio[near]}.`, draw(near));
      });
    }
    add(5, `No path leads to ${to}. Return -1.`, draw(to, 'bad'));
    return -1;
  },
});
