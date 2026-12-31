import { problem, bars, vars } from '../kit.ts';

export default problem({
  kicker: 'One pass',
  title: 'If you sold today, when should you have bought?',
  intro: 'The <strong>blue bar</strong> is the cheapest day so far. Each day asks: what if I sold now?',
  hook: "Cheapest so far, sell today?",
  code: ['cheapest, best = prices[0], 0', 'for price in prices:', '    cheapest = min(cheapest, price)', '    best = max(best, price - cheapest)', 'return best'],
  quiz: { question: 'Why not just max(prices) - min(prices)?', options: ['Too slow', 'The high may come before the low', 'It ignores zeros'], answer: 1, right: 'Correct. You have to buy before you can sell.', wrong: 'Not quite. Look at the first example: the 7 comes before the 1.' },
  presets: [
    { label: '7 1 5 3 6 4', p: [7, 1, 5, 3, 6, 4], expect: 5 },
    { label: 'only falling', p: [7, 6, 4, 3, 1], expect: 0 },
    { label: 'new low, no gain', p: [3, 9, 1, 4], expect: 6 },
  ],
  run({ p }: { p: number[] }, add) {
    let low = 0, best = 0;
    const draw = (i: number) => bars('price per day', p, (k) => (k === low ? 'alt' : k === i ? 'on' : k > i ? 'out' : ''));
    add(0, `Before anything happens, the cheapest price is ${p[0]}.`, draw(0), vars({ cheapest: p[0], best }));
    p.forEach((x, i) => {
      if (x < p[low]) { low = i; add(2, `${x} is a new low. From now on, this is the day to have bought.`, draw(i), vars({ cheapest: x, best })); return; }
      const gain = x - p[low], better = gain > best;
      best = Math.max(best, gain);
      add(3, `Sell at ${x}: ${x} − ${p[low]} = ${gain}. ${better ? 'New best.' : `Best stays ${best}.`}`, draw(i), vars({ cheapest: p[low], 'profit today': gain, best }));
    });
    add(4, `The best single trade earns ${best}.`, draw(p.length), vars({ best }));
    return best;
  },
});
