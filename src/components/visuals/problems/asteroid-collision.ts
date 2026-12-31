import { problem, at, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'Stack',
  title: 'Whom does it hit first?',
  intro: 'Right-movers <strong>wait</strong> on the stack. A left-mover meets the <strong>last</strong> of them first.',
  hook: "A left-mover fights the last right-mover.",
  code: ['for rock in asteroids:', '    while rock < 0 and the top flies right and is smaller:', '        stack.pop()', '    top is as large: stack.pop(), both are gone', '    top is larger: rock is gone', '    nobody in the way: stack.append(rock)', 'return stack'],
  quiz: { question: 'What happens with [-3, 5]?', options: ['5 wins', 'Nothing', 'Both explode'], answer: 1, right: 'Correct. They fly away from each other.', wrong: 'Not quite. In which direction does each one fly?' },
  presets: [
    { label: 'one breaks through', a: [4, 7, 2, -8, 3], expect: [-8, 3] },
    { label: '10 holds', a: [10, 2, -5], expect: [10] },
    { label: 'same size', a: [8, -8, -2], expect: [-2] },
  ],
  run({ a }: { a: number[] }, add) {
    const st: number[] = [];
    const show = (x: number) => (x > 0 ? `${x}→` : `←${-x}`);
    const draw = (i: number, m: State = '') => [cells('asteroids', a.map(show), (k) => (k === i ? 'on' : k < i ? 'out' : ''), { sub: false }), cells('stack (top on the right)', st.map(show), at(m, st.length - 1), { sub: false })];
    add(0, 'The arrows show the direction. Read from the left.', ...draw(-1));
    a.forEach((x, i) => {
      while (x < 0 && st.length && st[st.length - 1] > 0 && st[st.length - 1] < -x) { const view = draw(i, 'bad'), y = st.pop()!; add(2, `${-x} hits ${y}. The ${y} is smaller and explodes.`, ...view); }
      const top = st[st.length - 1];
      if (x < 0 && top > 0) {
        if (top === -x) { const view = draw(i, 'bad'); st.pop(); add(3, `${-x} hits ${top}. Same size: both are gone.`, ...view); }
        else add(4, `${-x} hits ${top}, which is larger. The ${-x} is gone.`, ...draw(i, 'ok'));
        return;
      }
      st.push(x);
      add(5, x > 0 ? `${x} flies right and waits.` : `Nobody is in the way. The ${-x} gets through to the left.`, ...draw(i, 'ok'));
    });
    add(6, st.length ? `What is left: ${st.join(', ')}.` : 'Nothing is left.', ...draw(a.length));
    return st;
  },
});
