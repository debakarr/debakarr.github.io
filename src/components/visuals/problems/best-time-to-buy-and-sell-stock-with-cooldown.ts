import { problem, at, cells, graph, type State, type GraphShape } from '../kit.ts';

export default problem({
  kicker: 'State machine',
  title: 'What situation are you in tonight?',
  intro: '<strong>hold</strong> a share, <strong>sold</strong> today, or <strong>free</strong> to buy. Keep the best profit for each.',
  hook: "Three situations, three numbers.",
  code: ['hold, sold, free = -inf, 0, 0', 'for price in prices:', '    hold = max(hold, free - price)', '    sold = hold + price', '    free = max(free, sold)      # all from yesterday', 'return max(sold, free)'],
  quiz: { question: 'You sold today. What can you be tomorrow?', options: ['hold', 'free', 'Both'], answer: 1, right: 'Correct. Tomorrow is the pause. After that you can buy.', wrong: 'Not quite. Is there an arrow from sold to hold?' },
  presets: [
    { label: '1 2 3 0 2', prices: [1, 2, 3, 0, 2], expect: 3 },
    { label: 'falling', prices: [5, 4, 2], expect: 0 },
    { label: 'wait for it', prices: [2, 6, 1, 7], expect: 6 },
  ],
  run({ prices }: { prices: number[] }, add) {
    let h = -Infinity, s = 0, f = 0;
    const n = (x: number) => (x === -Infinity ? '−∞' : x);
    const shape: GraphShape = { nodes: { free: [4, 6], hold: [18, 6], sold: [11, 17] }, edges: [['free', 'hold'], ['hold', 'sold'], ['sold', 'free']], directed: true };
    const draw = (i: number, links: Record<number, State> = {}) => [cells('price', prices, at('on', i), { sub: false }), graph('best profit in each situation', shape, { hold: 'alt', free: 'ok' }, { tags: { hold: n(h), sold: n(s), free: n(f) }, links })];
    add(0, 'Before the first day you are free, with a profit of 0.', ...draw(-1));
    prices.forEach((p, i) => {
      const buy = f - p > h, h2 = Math.max(h, f - p), s2 = h + p, f2 = Math.max(f, s), rest = s > f;
      const text = [buy ? `hold = ${f} − ${p} = ${h2} (buy)` : `hold stays ${n(h2)}`, h === -Infinity ? 'nothing to sell' : `sold = ${h} + ${p} = ${s2}`, rest ? `free = ${f2} (from yesterday's sale)` : `free stays ${f2}`];
      const had = h !== -Infinity;
      h = h2; s = s2; f = f2;
      add(4, `Price ${p}: ${text.join(', ')}.`, ...draw(i, { ...(buy ? at('on', 0) : {}), ...(had ? at('on', 1) : {}), ...(rest ? at('on', 2) : {}) }));
    });
    const r = Math.max(s, f);
    add(5, `At the end you hold nothing: max(${n(s)}, ${f}) = ${r}.`, ...draw(-1));
    return r;
  },
});
