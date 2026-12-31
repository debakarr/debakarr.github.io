import { problem, at, cells, calls, type State } from '../kit.ts';

export default problem({
  kicker: 'Sorted history',
  title: 'What was true at that time?',
  intro: 'Find the <strong>last entry</strong> that is not later than the time asked for.',
  hook: "The last entry that is not too late.",
  code: ['set(key, value, time): append to the history of key', 'get(key, time):', '    i = bisect_right(times[key], time)', '    return values[key][i - 1] if i else ""'],
  quiz: { question: 'Times are 2, 5, 9. get(…, 5) returns the value from…', options: ['2', '5', '9'], answer: 1, right: 'Correct. An entry at exactly that time is valid.', wrong: 'Not quite. "Not later than 5" includes 5.' },
  presets: [
    { label: 'mood diary', log: [[1, 'happy'], [4, 'tired'], [7, 'calm'], [9, 'proud']], ask: [5, 9, 0], expect: ['tired', 'proud', ''] },
  ],
  run({ log, ask }: { log: [number, string][]; ask: number[] }, add) {
    const have: [number, string][] = [], done: string[] = [], out: string[] = [];
    const draw = (m: Record<number, State> = {}) => [cells('history of "mood"', have.map((x) => x[1]), m, { sub: (i) => `t = ${have[i][0]}` }), calls(done)];
    add(0, 'No entries yet.', ...draw());
    for (const [t, v] of log) { have.push([t, v]); done.push(`set("mood", "${v}", ${t})`); add(0, `Time ${t} is later than everything before, so the list stays sorted.`, ...draw(at('on', have.length - 1))); }
    for (const t of ask) {
      let l = 0, r = have.length;
      while (l < r) {
        const mid = (l + r) >> 1, early = have[mid][0] <= t;
        add(2, `get at time ${t}: the entry at ${have[mid][0]} is ${early ? 'not too late. Look further right' : 'too late. Look further left'}.`, ...draw(Object.fromEntries(have.map((_, i) => [i, i === mid ? 'on' : i < l || i >= r ? 'out' : ''])) as Record<number, State>));
        if (early) l = mid + 1; else r = mid;
      }
      const v = l ? have[l - 1][1] : '';
      out.push(v); done.push(`get("mood", ${t}) = "${v}"`);
      add(3, l ? `The last entry up to time ${t} says "${v}".` : `Every entry is later than ${t}. Return "".`, ...draw(l ? at('ok', l - 1) : {}));
    }
    return out;
  },
});
