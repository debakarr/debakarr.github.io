import { problem, at, cells } from '../kit.ts';

export default problem({
  kicker: 'Stack',
  title: 'Act now or wait?',
  intro: '<strong>× and ÷</strong> act on the top number at once. <strong>+ and −</strong> put a number down for later.',
  hook: "Times acts at once, plus waits.",
  code: ['for op, num in the text:', '    "*": stack.append(stack.pop() * num)', '    "/": stack.append(int(stack.pop() / num))', '    "+": stack.append(num)    "-": stack.append(-num)', 'return sum(stack)'],
  quiz: { question: 'The stack is [6, -4], next comes * 3. What is on it now?', options: ['[6, -12]', '[6]', '[18, -4]'], answer: 0, right: 'Correct. Only the top number is involved.', wrong: 'Not quite. Multiplication takes only its direct neighbour.' },
  presets: [
    { label: '3+2*2', s: '3+2*2', expect: 7 },
    { label: '14-3/2', s: '14-3/2', expect: 13 },
    { label: '2*3*4-9/3+1', s: '2*3*4-9/3+1', expect: 22 },
  ],
  run({ s }: { s: string }, add) {
    const parts = [...s.matchAll(/([-+*/]?)(\d+)/g)].map((m) => [m[1], +m[2]] as [string, number]);
    const st: number[] = [];
    const draw = (i: number) => [cells('the text', parts.map(([o, n]) => o + n), (k) => (k === i ? 'on' : k < i ? 'out' : ''), { sub: false }), cells('stack (top on the right)', st, at('ok', i < parts.length && i >= 0 ? st.length - 1 : -1), { sub: false })];
    add(0, 'Read an operator and a number at a time.', ...draw(-1));
    parts.forEach(([op, n], i) => {
      if (op === '*' || op === '/') {
        const a = st.pop()!, r = op === '*' ? a * n : Math.trunc(a / n);
        st.push(r);
        add(op === '*' ? 1 : 2, `${op === '*' ? 'Times' : 'Divided by'} acts at once: ${a} ${op === '*' ? '×' : '÷'} ${n} = ${r}${op === '/' && a % n ? ', without the decimals' : ''}.`, ...draw(i));
      } else { st.push(op === '-' ? -n : n); add(3, op === '-' ? `Minus: put −${n} down.` : `${i ? 'Plus' : 'The first number'}: put ${n} down and wait.`, ...draw(i)); }
    });
    const r = st.reduce((a, b) => a + b);
    add(4, `Add up what is on the stack: ${r}.`, ...draw(parts.length));
    return r;
  },
});
