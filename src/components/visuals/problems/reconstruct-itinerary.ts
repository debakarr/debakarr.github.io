import { problem, at, cells, table, graph, type State } from '../kit.ts';

export default problem({
  kicker: 'Euler path',
  title: 'What do you know when you are stuck?',
  intro: 'Fly until no ticket is left. That city belongs at the <strong>end</strong> of the route.',
  hook: "Stuck? Then this is the end of the route.",
  code: ['flights = tickets by city, smallest first', 'stack = ["JFK"]', 'while stack:', '    if a ticket is left here: stack.append(next city)', '    else: route.append(stack.pop())  # stuck', 'return route[::-1]'],
  quiz: { question: 'You are stuck in KUL with tickets left. What do you do?', options: ['Give KUL back and try something else', 'Write KUL down as the end and go back'], answer: 1, right: 'Correct. No decision has to be undone.', wrong: 'Not quite. The ticket to KUL has to be used at some point. When?' },
  presets: [
    { label: 'dead end first', t: [['JFK', 'KUL'], ['JFK', 'NRT'], ['NRT', 'JFK']], expect: ['JFK', 'NRT', 'JFK', 'KUL'] },
    { label: 'five tickets', t: [['JFK', 'SFO'], ['JFK', 'ATL'], ['SFO', 'ATL'], ['ATL', 'JFK'], ['ATL', 'SFO']], expect: ['JFK', 'ATL', 'JFK', 'SFO', 'ATL', 'SFO'] },
  ],
  run({ t }: { t: [string, string][] }, add) {
    const spots: [number, number][] = [[16, 4], [5, 17], [27, 17]];
    const names = [...new Set(t.flat())];
    const nodes = Object.fromEntries(names.map((n, i) => [n, spots[i]]));
    const used = new Set<number>();
    const stack = ['JFK'], route: string[] = [];
    const draw = (m: State = 'on') => [
      graph('cities', { nodes, edges: t, directed: true }, stack.length ? at(m, stack[stack.length - 1]) : {}, { links: Object.fromEntries(t.map((_, i) => [i, used.has(i) ? 'out' : 'ok'])) }),
      table('tickets left', names.map((n) => [n, t.filter((x, i) => x[0] === n && !used.has(i)).map((x) => x[1]).sort().join(' ') || '—'])),
      cells('on the way', stack, at(m, stack.length - 1), { sub: false }), cells('route, from the front', [...route].reverse(), at('ok', 0), { sub: false }),
    ];
    add(1, 'Start at JFK with all tickets.', ...draw());
    while (stack.length) {
      const here = stack[stack.length - 1];
      const next = t.map((x, i) => ({ to: x[1], from: x[0], i })).filter((x) => x.from === here && !used.has(x.i)).sort((a, b) => (a.to < b.to ? -1 : 1))[0];
      if (next) { used.add(next.i); stack.push(next.to); add(3, `From ${here}, the first in the alphabet is ${next.to}. Use that ticket.`, ...draw()); }
      else { route.push(here); stack.pop(); add(4, `No ticket leads on from ${here}. It goes in front of the route${stack.length ? `. Back to ${stack[stack.length - 1]}` : ''}.`, ...draw('alt')); }
    }
    return route.reverse();
  },
});
