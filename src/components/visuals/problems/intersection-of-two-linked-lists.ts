import { problem, chain, vars } from '../kit.ts';

export default problem({
  kicker: 'Two walkers',
  title: 'How do both walk the same distance?',
  intro: 'At the end of its own list, each goes on in the <strong>other</strong> one. So the difference cancels out.',
  hook: "At the end, go on in the other list.",
  code: ['a, b = headA, headB', 'while a is not b:', '    a = a.next if a else headB', '    b = b.next if b else headA', 'return a'],
  quiz: { question: 'The lists share nothing. What happens?', options: ['Endless loop', 'Both reach None together'], answer: 1, right: 'Correct. None is not None is false, so the loop ends.', wrong: 'Not quite. After the same number of steps, both are at the end.' },
  presets: [
    { label: 'share 8 and 9', x: [1, 2], y: [5, 6, 7], z: [8, 9], expect: 8 },
    { label: 'nothing shared', x: [1, 2], y: [3], z: [], expect: null },
  ],
  run({ x, y, z }: { x: number[]; y: number[]; z: number[] }, add) {
    const A = [...x, ...z], B = [...y, ...z];
    type Spot = { list: 'a' | 'b'; i: number };
    let a: Spot = { list: 'a', i: 0 }, b: Spot = { list: 'b', i: 0 };
    const of = (s: Spot) => (s.list === 'a' ? A : B), val = (s: Spot) => of(s)[s.i] ?? null;
    const front = (s: Spot) => (s.list === 'a' ? x : y).length;
    const same = () => val(a) === val(b);
    const row = (name: 'a' | 'b', list: number[], own: number) => chain(`list ${name}`, list, (i) => {
      const here = (s: Spot) => (i < own ? s.list === name && s.i === i : s.i >= front(s) && s.i < of(s).length && list[i] === val(s));
      return here(a) && here(b) ? 'ok' : here(a) ? 'on' : here(b) ? 'alt' : i >= own ? '' : '';
    }, { tags: (i) => { const here = (s: Spot) => s.i < of(s).length && val(s) === list[i]; return [here(a) ? 'a' : '', here(b) ? 'b' : ''].filter(Boolean).join(' ') || ' '; } });
    const draw = () => [row('a', A, x.length), row('b', B, y.length), vars({ a: val(a), b: val(b) })];
    add(0, z.length ? `Both start at the front. From ${z[0]} on, the nodes are the same.` : 'Both start at the front.', ...draw());
    while (!same()) {
      const step = (s: Spot): Spot => (s.i < of(s).length ? { ...s, i: s.i + 1 } : { list: s.list === 'a' ? 'b' : 'a', i: 0 });
      const ja = a.i >= of(a).length, jb = b.i >= of(b).length;
      a = step(a); b = step(b);
      add(ja || !jb ? 2 : 3, ja && jb ? 'Both change over to the other list.' : ja ? `a was at the end and goes on in list ${a.list}.` : jb ? `b was at the end and goes on in list ${b.list}.` : 'Both take a step.', ...draw());
    }
    const res = val(a);
    add(4, res === null ? 'Both have arrived at None. There is no shared node.' : `Both are on the ${res}: the first shared node.`, ...draw());
    return res;
  },
});
