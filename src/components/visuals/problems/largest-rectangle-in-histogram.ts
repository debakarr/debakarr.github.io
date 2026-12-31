import { problem, cells, bars, vars } from '../kit.ts';

export default problem({
  kicker: 'Monotonic stack',
  title: 'Where is this bar stopped?',
  intro: 'Rising bars wait on the <strong>stack</strong>. A lower bar shows where the taller ones end.',
  hook: "A lower bar closes the taller ones.",
  code: ['stack = [-1]', 'for i, h in enumerate(heights + [0]):', '    while the top bar is >= h:', '        height = heights[stack.pop()]', '        width = i - stack[-1] - 1', '        best = max(best, height * width)', '    stack.append(i)'],
  quiz: { question: 'Why add a 0 at the end?', options: ['To close all open bars', 'For empty lists', 'To make it faster'], answer: 0, right: 'Correct. Every bar is taller than 0, so all are popped.', wrong: 'Not quite. What about bars that never met a lower one?' },
  presets: [
    { label: '2 1 5 6 2 3', h: [2, 1, 5, 6, 2, 3], expect: 10 },
    { label: 'rising', h: [1, 2, 3, 4], expect: 6 },
    { label: 'equal bars', h: [3, 3, 3], expect: 9 },
  ],
  run({ h }: { h: number[] }, add) {
    const st = [-1];
    let best = 0;
    const draw = (i: number, l = -9, r = -9) => [bars('heights', h, (k) => (k >= l && k <= r ? 'ok' : k === i ? 'on' : st.includes(k) ? 'alt' : ''), {}), cells('stack (top on the right)', st.slice(1).map((k) => h[k]), {}, { sub: (k) => `pos ${st[k + 1]}`, keys: st.slice(1) }), vars({ best })];
    add(0, 'The stack is empty.', ...draw(-5));
    [...h, 0].forEach((x, i) => {
      const end = i === h.length;
      while (st[st.length - 1] !== -1 && h[st[st.length - 1]] >= x) {
        const p = st.pop()!, l = st[st.length - 1] + 1, w = i - l, area = h[p] * w;
        const up = area > best;
        best = Math.max(best, area);
        add(5, `${end ? 'The end' : `Height ${x}`} stops the ${h[p]}. It reaches from ${l} to ${i - 1}: ${h[p]} × ${w} = ${area}.${up ? ' New best.' : ''}`, ...draw(i, l, i - 1));
      }
      if (!end) { st.push(i); add(6, `${x} may still grow to the right. It waits.`, ...draw(i)); }
    });
    return best;
  },
});
