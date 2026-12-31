import { problem, spans, type State } from '../kit.ts';

export default problem({
  kicker: 'Intervals',
  title: 'Before, touching or after?',
  intro: 'Each interval ends <strong>before</strong> the new one, <strong>touches</strong> it, or starts <strong>after</strong> it.',
  hook: "Before, touching, after.",
  code: ['start, end = newInterval', 'before = intervals that end before start', 'touching: start = min(starts), end = max(ends)', 'after = intervals that start after end', 'return before + [[start, end]] + after'],
  quiz: { question: 'New interval [4, 8]. What happens to [8, 10]?', options: ['It stays', 'It is merged'], answer: 1, right: 'Correct. They share the point 8.', wrong: 'Not quite. Does [8, 10] start after 8?' },
  presets: [
    { label: 'swallows three', list: [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], neu: [4, 8], expect: [[1, 2], [3, 10], [12, 16]] },
    { label: 'fits in a gap', list: [[1, 3], [8, 10]], neu: [5, 6], expect: [[1, 3], [5, 6], [8, 10]] },
    { label: 'at the end', list: [[1, 5]], neu: [6, 8], expect: [[1, 5], [6, 8]] },
  ],
  run({ list, neu }: { list: [number, number][]; neu: [number, number] }, add) {
    let [s, e] = neu;
    const max = Math.max(neu[1], ...list.map((x) => x[1])) + 1;
    const st: State[] = list.map(() => '');
    const res: number[][] = [];
    const draw = (m: State = 'on') => [spans('calendar', list.map(([a, b], i) => ({ a, b, s: st[i] })), max), spans('new interval', [{ a: s, b: e, s: m }], max)];
    add(0, `Insert ${s}–${e}.`, ...draw());
    let placed = false;
    list.forEach(([a, b], i) => {
      if (b < neu[0]) { st[i] = 'ok'; res.push([a, b]); add(1, `${a}–${b} ends before ${neu[0]}. Keep it.`, ...draw()); }
      else if (a <= neu[1]) { st[i] = 'alt'; s = Math.min(s, a); e = Math.max(e, b); add(2, `${a}–${b} touches the new one. Swallow it: now ${s}–${e}.`, ...draw()); st[i] = 'out'; }
      else { if (!placed) { res.push([s, e]); placed = true; } st[i] = 'ok'; res.push([a, b]); add(3, `${a}–${b} starts after ${e}. Keep it.`, ...draw('ok')); }
    });
    if (!placed) res.push([s, e]);
    add(4, 'Put all three groups together.', spans('result', res.map(([a, b]) => ({ a, b, s: a === s ? 'on' : 'ok' })), max));
    return res;
  },
});
