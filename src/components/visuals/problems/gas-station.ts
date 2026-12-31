import { problem, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Greedy',
  title: 'Which starts can you rule out?',
  intro: 'If the tank runs dry, <strong>no station so far</strong> can be the start. Go on after it.',
  hook: "Ran dry? Start after this station.",
  code: ['if sum(gas) < sum(cost): return -1', 'start = tank = 0', 'for i in range(n):', '    tank += gas[i] - cost[i]', '    if tank < 0: start = i + 1; tank = 0', 'return start'],
  quiz: { question: 'You start at 2 and run dry after 5. What is the next candidate?', options: ['3', '6'], answer: 1, right: 'Correct. 3, 4 and 5 would fail at the same place.', wrong: 'Not quite. You reached 3 with a tank that wasn\'t below zero. Would starting there empty be better?' },
  presets: [
    { label: 'start at 3', gas: [1, 2, 3, 4, 5], cost: [3, 4, 5, 1, 2], expect: 3 },
    { label: 'two attempts', gas: [5, 1, 2, 6, 3], cost: [3, 4, 1, 4, 4], expect: 2 },
    { label: 'too little fuel', gas: [2, 3, 4], cost: [3, 4, 3], expect: -1 },
  ],
  run({ gas, cost }: { gas: number[]; cost: number[] }, add) {
    const d = gas.map((g, i) => g - cost[i]), sum = d.reduce((a, b) => a + b);
    let start = 0, tank = 0;
    const draw = (i: number, m: State = 'on') => [cells('gas − cost', d.map((x) => (x > 0 ? `+${x}` : x)), (k) => (k === i ? m : k < start ? 'out' : k <= i ? 'ok' : ''), { sub: (k) => `${gas[k]}−${cost[k]}`, tags: { [start]: 'start' } }), vars({ tank, total: sum })];
    add(0, sum < 0 ? `The total is ${sum}. There isn't enough fuel in the whole circle.` : `The total is ${sum}, not below zero. So there is an answer.`, ...draw(-1));
    if (sum < 0) { add(0, 'Return -1.', ...draw(-1)); return -1; }
    d.forEach((x, i) => {
      tank += x;
      if (tank >= 0) { add(3, `Station ${i}: ${x < 0 ? '−' : '+'}${Math.abs(x)}. The tank holds ${tank}.`, ...draw(i)); return; }
      add(3, `Station ${i}: ${x < 0 ? '−' : '+'}${Math.abs(x)}. The tank would be at ${tank}.`, ...draw(i, 'bad'));
      const from = start;
      start = i + 1; tank = 0;
      add(4, `${from === i ? `Station ${i} fails` : `Stations ${from} to ${i} all fail here`}. Try again from ${start}.`, ...draw(-1));
    });
    add(5, `From ${start} to the end the tank never ran dry. The answer is ${start}.`, ...draw(d.length - 1, 'ok'));
    return start;
  },
});
