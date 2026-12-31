import { problem, cells, vars, spans, type State } from '../kit.ts';

export default problem({
  kicker: 'Sort and compare',
  title: 'Will you catch the car ahead?',
  intro: 'Compare how long each car would take <strong>alone</strong> with the fleet ahead of it.',
  hook: "Start from the front and compare arrival times.",
  code: ['fleets = 0; slowest = 0', 'for place, pace in cars, front one first:', '    hours = (target - place) / pace', '    if hours > slowest: fleets += 1; slowest = hours', '    else: it joins the fleet ahead', 'return fleets'],
  quiz: { question: 'The fleet ahead needs 4 hours. You would need 3. What happens?', options: ['You join it', 'You form a new fleet', 'You overtake'], answer: 0, right: 'Correct. You catch up and arrive after 4 hours as well.', wrong: 'Not quite. You are faster, but there is only one lane.' },
  presets: [
    { label: 'five cars', target: 12, pos: [10, 8, 0, 5, 3], sp: [2, 4, 1, 1, 3], expect: 3 },
    { label: 'one slow leader', target: 10, pos: [6, 4, 0], sp: [1, 2, 5], expect: 1 },
  ],
  run({ target, pos, sp }: { target: number; pos: number[]; sp: number[] }, add) {
    const cars = pos.map((p, i) => ({ p, s: sp[i], h: (target - p) / sp[i] })).sort((a, b) => b.p - a.p);
    let fleets = 0, slow = 0;
    const st: State[] = cars.map(() => '');
    const name: string[] = [];
    const draw = (i: number) => [spans(`road to ${target}`, cars.map((c, k) => ({ a: c.p, b: target, s: k === i ? 'on' : st[k], text: `speed ${c.s}` })), target), cells('hours alone', cars.map((c, k) => (k <= i || i < 0 ? c.h : '')), (k) => (k === i ? 'on' : st[k]), { sub: (k) => name[k] ?? '·' }), vars({ fleets, slowest: slow })];
    add(0, 'Sorted by position. The top car is closest to the target.', ...draw(-1));
    cars.forEach((c, i) => {
      const fresh = c.h > slow, old = slow;
      if (fresh) { fleets++; slow = c.h; }
      name[i] = `fleet ${fleets}`;
      add(fresh ? 3 : 4, `(${target} − ${c.p}) / ${c.s} = ${c.h} hour${c.h === 1 ? '' : 's'}. ${!i ? 'It leads the first fleet.' : fresh ? `Slower than the ${old} ahead, so it never catches up. New fleet.` : `Not slower than the ${slow} ahead, so it catches up and joins.`}`, ...draw(i));
      st[i] = fleets % 2 ? 'ok' : 'alt';
    });
    add(5, `${fleets} fleet${fleets === 1 ? '' : 's'} arrive${fleets === 1 ? 's' : ''}.`, ...draw(-1));
    return fleets;
  },
});
