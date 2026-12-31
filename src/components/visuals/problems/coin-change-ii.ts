import { problem, at, cells } from '../kit.ts';

export default problem({
  kicker: 'Dynamic programming',
  title: 'What does one more coin make possible?',
  intro: 'Ways <strong>without</strong> this coin + ways with <strong>one of them on top</strong>.',
  hook: "Coins outside, amounts inside.",
  code: ['ways = [1] + [0] * amount', 'for coin in coins:', '    for total in range(coin, amount + 1):', '        ways[total] += ways[total - coin]', 'return ways[amount]'],
  quiz: { question: 'With 1s and 2s: how many ways to pay 4?', options: ['3', '5'], answer: 0, right: 'Correct. No 2, one 2 or two 2s.', wrong: 'Not quite. 5 is the answer when the order matters.' },
  presets: [
    { label: '1 2 5 → 5', coins: [1, 2, 5], amount: 5, expect: 4 },
    { label: '2 → 3', coins: [2], amount: 3, expect: 0 },
    { label: '2 3 → 6', coins: [2, 3], amount: 6, expect: 2 },
  ],
  run({ coins, amount }: { coins: number[]; amount: number }, add) {
    const w = [1, ...Array(amount).fill(0)];
    const draw = (c: number, t = -9) => [cells('coins', coins, (i) => (i === c ? 'on' : i < c ? 'ok' : ''), { sub: false }), cells('ways for each amount', w, { ...(c >= 0 ? at('alt', t - coins[c]) : {}), ...at('on', t) })];
    add(0, 'One way to pay 0: no coins at all.', ...draw(-1));
    coins.forEach((coin, c) => {
      if (coin > amount) { add(2, `The ${coin} is larger than the amount.`, ...draw(c)); return; }
      for (let t = coin; t <= amount; t++) {
        const old = w[t];
        w[t] += w[t - coin];
        add(3, `Amount ${t}: ${old} without a ${coin}, plus ${w[t - coin]} with a ${coin} on top of ${t - coin}. That makes ${w[t]}.`, ...draw(c, t));
      }
    });
    add(4, `${w[amount]} way${w[amount] === 1 ? '' : 's'} to pay ${amount}.`, ...draw(coins.length));
    return w[amount];
  },
});
