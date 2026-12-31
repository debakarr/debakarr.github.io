import { problem, at, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Dynamic programming',
  title: 'What did you owe before the last coin?',
  intro: 'For each amount, look back by <strong>one coin</strong> and take the smallest count you find.',
  hook: "Which coin was the last one?",
  code: ['best = [0] + [never] * amount', 'for total in range(1, amount + 1):', '    for coin in coins:', '        best[total] = min(best[total], best[total - coin] + 1)', 'return best[amount] or -1 if impossible'],
  quiz: { question: 'Why can taking the biggest coin first fail?', options: ['It is slower', 'The rest may be hard to pay', 'Coins run out'], answer: 1, right: 'Correct. After the 4, the 2 that is left costs two more coins.', wrong: 'Not quite. Pay 6 with 1, 3 and 4 and see what is left after the 4.' },
  presets: [
    { label: '1 3 4 → 6', coins: [1, 3, 4], amount: 6, expect: 2 },
    { label: '2 5 → 8', coins: [2, 5], amount: 8, expect: 4 },
    { label: '2 → 3', coins: [2], amount: 3, expect: -1 },
  ],
  run({ coins, amount }: { coins: number[]; amount: number }, add) {
    const best = [0];
    const draw = (t: number, from: number[] = []) => [vars({ coins: coins.join(', ') }), cells('fewest coins for each amount', Array.from({ length: amount + 1 }, (_, i) => (i in best ? (best[i] === Infinity ? '✕' : best[i]) : '')), { ...at('on', ...from), ...at('ok', t) })];
    add(0, 'Paying 0 takes 0 coins.', ...draw(0));
    for (let t = 1; t <= amount; t++) {
      const from = coins.filter((c) => c <= t).map((c) => t - c);
      best[t] = Math.min(Infinity, ...from.map((f) => best[f] + 1));
      const good = from.filter((f) => best[f] < Infinity);
      add(3, best[t] === Infinity ? `Amount ${t}: no coin leads back to an amount we can pay.` : `Amount ${t}: come from ${good.map((f) => `${f} (${best[f]} coin${best[f] === 1 ? '' : 's'})`).join(' or ')}. Best is ${best[t]}.`, ...draw(t, from));
    }
    const r = best[amount] === Infinity ? -1 : best[amount];
    add(4, r < 0 ? `${amount} can't be paid. Return -1.` : `${amount} takes ${r} coins.`, ...draw(amount));
    return r;
  },
});
