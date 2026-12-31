import { problem, at, cells } from '../kit.ts';

export default problem({
  kicker: 'Stack',
  title: 'Which two numbers does the operator mean?',
  intro: 'Numbers go on the <strong>stack</strong>. An operator takes the top two and puts back one.',
  hook: "Numbers wait, operators take two.",
  code: ['for token in tokens:', '    if token is a number: stack.append(int(token))', '    else:', '        right, left = stack.pop(), stack.pop()', '        stack.append(left op right)', 'return stack[0]'],
  quiz: { question: '["7", "2", "-"] gives…', options: ['5', '-5'], answer: 0, right: 'Correct. 2 is popped first, so it is the right number.', wrong: 'Not quite. The number popped first belongs on the right.' },
  presets: [
    { label: '(2 + 1) × 3', t: ['2', '1', '+', '3', '*'], expect: 9 },
    { label: '4 + 13 / 5', t: ['4', '13', '5', '/', '+'], expect: 6 },
    { label: 'negative division', t: ['1', '8', '-', '2', '/'], expect: -3 },
  ],
  run({ t }: { t: string[] }, add) {
    const st: number[] = [];
    const draw = (i: number) => [cells('tokens', t, (k) => (k === i ? 'on' : k < i ? 'out' : ''), { sub: false }), cells('stack (top on the right)', st, at(i >= t.length ? 'ok' : 'on', st.length - 1), { sub: false })];
    add(0, 'Read from left to right.', ...draw(-1));
    t.forEach((x, i) => {
      if (!isNaN(+x)) { st.push(+x); add(1, `${x} is a number. It waits on the stack.`, ...draw(i)); return; }
      const r = st.pop()!, l = st.pop()!;
      const v = x === '+' ? l + r : x === '-' ? l - r : x === '*' ? l * r : Math.trunc(l / r);
      st.push(v);
      add(4, `${x} takes the last two: ${l} ${x === '*' ? '×' : x} ${r} = ${v}.${x === '/' && l % r ? ' The fraction is dropped.' : ''}`, ...draw(i));
    });
    add(5, `One number is left: ${st[0]}.`, ...draw(t.length));
    return st[0];
  },
});
