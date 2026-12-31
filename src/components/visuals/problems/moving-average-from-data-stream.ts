import { problem, at, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Data stream',
  title: 'What changes when the window moves?',
  intro: 'Only two numbers: one <strong>comes in</strong>, one <strong>drops out</strong>. Correct the sum by these two.',
  hook: "One in, one out, sum updated.",
  code: ['self.window.append(val)', 'self.total += val', 'if len(self.window) > self.size:', '    self.total -= self.window.popleft()', 'return self.total / len(self.window)'],
  quiz: { question: 'size = 5, only 2 values so far. Divide by what?', options: ['5', '2'], answer: 1, right: 'Correct. Only what is there counts.', wrong: 'Not quite. Three of the five places are still empty.' },
  presets: [
    { label: 'size 3', size: 3, stream: [1, 10, 3, 5, 7], expect: [1, 5.5, 4.67, 6, 5] },
    { label: 'size 2', size: 2, stream: [4, 8, 0, 2], expect: [4, 6, 4, 1] },
  ],
  run({ size, stream }: { size: number; stream: number[] }, add) {
    let total = 0;
    const out: number[] = [];
    const draw = (i: number, from: number, gone = -1) => [cells('stream', stream, (k) => (k === gone ? 'bad' : k === i ? 'on' : k >= from && k < i ? 'alt' : k > i ? '' : 'out'), { sub: false }), vars({ total, count: Math.max(0, i - from + 1) }), cells('averages', out, at('ok', out.length - 1), { sub: false })];
    stream.forEach((v, i) => {
      total += v;
      const over = i >= size;
      add(1, `${v} comes in. The sum is ${total}.`, ...draw(i, Math.max(0, i - size)));
      if (over) { total -= stream[i - size]; add(3, `The window is too large. ${stream[i - size]} drops out: ${total}.`, ...draw(i, i - size + 1, i - size)); }
      const n = Math.min(size, i + 1);
      out.push(Math.round((total / n) * 100) / 100);
      add(4, `${total} / ${n} = ${out[i]}.`, ...draw(i, Math.max(0, i - size + 1)));
    });
    return out;
  },
});
