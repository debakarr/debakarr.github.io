import { problem, at, cells, graph } from '../kit.ts';

export default problem({
  kicker: 'Round by round',
  title: 'What can one more flight improve?',
  intro: 'After round r you know the cheapest prices with <strong>at most r flights</strong>.',
  hook: "One round per flight, prices from the last round.",
  code: ['price = [inf] * n; price[src] = 0', 'for _ in range(k + 1):', '    old = price[:]', '    for start, end, cost in flights:', '        price[end] = min(price[end], old[start] + cost)', 'return price[dst] or -1'],
  quiz: { question: 'Why use the old prices?', options: ['So that a round adds only one flight', 'To save memory', 'They are always lower'], answer: 0, right: 'Correct. Otherwise two flights could slip into a single round.', wrong: 'Not quite. What if a price from this very round is used straight away?' },
  presets: [
    { label: '1 stop', n: 4, f: [[0, 1, 1], [1, 2, 1], [0, 2, 5], [2, 3, 1]], src: 0, dst: 3, k: 1, expect: 6 },
    { label: '2 stops', n: 4, f: [[0, 1, 1], [1, 2, 1], [0, 2, 5], [2, 3, 1]], src: 0, dst: 3, k: 2, expect: 3 },
    { label: 'no stops', n: 4, f: [[0, 1, 1], [1, 2, 1], [0, 2, 5], [2, 3, 1]], src: 0, dst: 3, k: 0, expect: -1 },
  ],
  run({ n, f, src, dst, k }: { n: number; f: [number, number, number][]; src: number; dst: number; k: number }, add) {
    const nodes: Record<string, [number, number]> = { 0: [3, 15], 1: [12, 5], 2: [21, 15], 3: [32, 15] };
    let p = Array.from({ length: n }, (_, i) => (i === src ? 0 : Infinity));
    const s = (x: number) => (x === Infinity ? '∞' : x);
    const draw = (old: number[], i = -1, better = false) => [graph('', { nodes, edges: f, directed: true }, { ...at('alt', src), ...at('ok', dst) }, { links: i >= 0 ? { [i]: 'on' } : {} }), cells('old prices (last round)', old.map(s), i >= 0 ? at('alt', f[i][0]) : {}, { sub: (c) => `city ${c}` }), cells('prices now', p.map(s), i >= 0 ? at(better ? 'ok' : 'on', f[i][1]) : {}, { sub: (c) => `city ${c}` })];
    add(0, `From city ${src} to city ${dst} with at most ${k} stop${k === 1 ? '' : 's'}: ${k + 1} flight${k ? 's' : ''}.`, ...draw(p));
    for (let r = 1; r <= k + 1; r++) {
      const old = [...p];
      add(2, `Round ${r}: keep the prices of the last round.`, ...draw(old));
      f.forEach(([a, b, c], i) => {
        if (old[a] === Infinity) return;
        const t = old[a] + c, better = t < p[b];
        const was = p[b];
        if (better) p[b] = t;
        add(4, `Flight ${a} → ${b}: ${old[a]} + ${c} = ${t}. ${better ? `Better than ${s(was)}.` : `Not better than ${s(was)}.`}`, ...draw(old, i, better));
      });
    }
    const r = p[dst] === Infinity ? -1 : p[dst];
    add(5, r < 0 ? `City ${dst} can't be reached with so few flights. Return -1.` : `The cheapest price is ${r}.`, ...draw(p));
    return r;
  },
});
