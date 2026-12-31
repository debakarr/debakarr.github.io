import { problem, chain, vars, calls, type State } from '../kit.ts';

export default problem({
  kicker: 'Map + linked list',
  title: 'Which entry has waited the longest?',
  intro: 'Every use moves an entry to the <strong>right</strong>. When it gets too full, the <strong>left</strong> one goes.',
  hook: "Touched goes to the front, the last one goes out.",
  code: ['get(key): not there → -1', '    otherwise move it to the end, return its value', 'put(key, value): store it at the end', '    if len > capacity: remove the first one'],
  quiz: { question: 'Order is 1, 2, 3. get(1), then put(4) with capacity 3. Who goes?', options: ['1', '2', '3'], answer: 1, right: 'Correct. Reading 1 moved it to the end.', wrong: 'Not quite. What does the order look like after get(1)?' },
  presets: [
    { label: 'capacity 2', cap: 2, ops: [[1, 10], [2, 20], [1], [3, 30], [2], [4, 40], [1], [3]], expect: [10, -1, -1, 30] },
    { label: 'overwrite', cap: 2, ops: [[1, 10], [2, 20], [1, 15], [3, 30], [1], [2]], expect: [15, -1] },
  ],
  run({ cap, ops }: { cap: number; ops: number[][] }, add) {
    let list: [number, number][] = [];
    const log: string[] = [], out: number[] = [];
    const draw = (hot = -1, m: State = 'on') => [chain('least recent → most recent', list.map(([k, v]) => `${k}:${v}`), (i) => (list[i][0] === hot ? m : ''), { keys: list.map((x) => x[0]), end: '' }), vars({ size: list.length, capacity: cap }), calls(log)];
    add(0, `Room for ${cap} entries, shown as key:value.`, ...draw());
    for (const [k, v] of ops) {
      const have = list.find((x) => x[0] === k);
      if (v === undefined) {
        out.push(have ? have[1] : -1); log.push(`get(${k}) = ${have ? have[1] : -1}`);
        if (have) list = [...list.filter((x) => x !== have), have];
        add(have ? 1 : 0, have ? `Key ${k} is there. Return ${have[1]} and move it to the end.` : `Key ${k} is not there. Return -1.`, ...draw(k, 'ok'));
      } else {
        list = [...list.filter((x) => x[0] !== k), [k, v]]; log.push(`put(${k}, ${v})`);
        add(2, have ? `Key ${k} gets the new value ${v} and moves to the end.` : `Store ${k}:${v} at the end.${list.length > cap ? ' Now there is one too many.' : ''}`, ...draw(k));
        if (list.length > cap) { const [g] = list.shift()!; add(3, `Key ${g} has not been used for the longest time. It goes.`, ...draw(k)); }
      }
    }
    return out;
  },
});
