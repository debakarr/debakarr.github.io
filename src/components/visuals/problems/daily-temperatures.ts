import { problem, at, cells } from '../kit.ts';

export default problem({
  kicker: 'Monotonic stack',
  title: 'Whose wait ends today?',
  intro: 'Days without an answer wait on the <strong>stack</strong>. A warmer day sends the colder ones home.',
  hook: "Cold days wait for a warmer one.",
  code: ['waiting = []  # days without an answer', 'for today, temp in enumerate(temperatures):', '    while waiting and temperatures[waiting[-1]] < temp:', '        day = waiting.pop(); answer[day] = today - day', '    waiting.append(today)', 'return answer'],
  quiz: { question: '80, 75 and 70 are waiting. Today is 77. Who goes home?', options: ['Only 70', '70 and 75', 'Everyone'], answer: 1, right: 'Correct. At 80 you stop.', wrong: 'Not quite. Check from the top until somebody is not colder than 77.' },
  presets: [
    { label: 'a week', t: [73, 74, 75, 71, 69, 72, 76, 73], expect: [1, 1, 4, 2, 1, 1, 0, 0] },
    { label: 'cooling, then hot', t: [50, 40, 30, 60], expect: [3, 2, 1, 0] },
  ],
  run({ t }: { t: number[] }, add) {
    const ans: (number | string)[] = t.map(() => '');
    const w: number[] = [];
    const draw = (i: number, m: number[] = []) => [cells('temperatures', t, (k) => (m.includes(k) ? 'ok' : k === i ? 'on' : w.includes(k) ? 'alt' : ''), { sub: (k) => (ans[k] === '' ? '·' : `+${ans[k]}`) }), cells('waiting (top on the right)', w.map((d) => t[d]), at('alt', w.length - 1), { sub: (k) => `day ${w[k]}`, keys: w })];
    add(0, 'Nobody is waiting yet.', ...draw(-1));
    t.forEach((x, i) => {
      const home: number[] = [];
      while (w.length && t[w[w.length - 1]] < x) { const d = w.pop()!; ans[d] = i - d; home.push(d); }
      if (home.length) add(3, `${x} is warmer than ${home.map((d) => t[d]).join(', ')}. ${home.length > 1 ? 'They go' : 'It goes'} home after ${home.map((d) => ans[d]).join(', ')} day${home.length > 1 || ans[home[0]] !== 1 ? 's' : ''}.`, ...draw(i, home));
      w.push(i);
      add(4, `Day ${i} (${x}) starts to wait.`, ...draw(i));
    });
    const res = ans.map((a) => (a === '' ? 0 : +a));
    w.forEach((d) => (ans[d] = 0));
    add(5, 'Whoever is still waiting gets a 0.', ...draw(-1));
    return res;
  },
});
