import { problem, at, cells } from '../kit.ts';

export default problem({
  kicker: 'Dynamic programming',
  title: 'Did the last letter use one digit or two?',
  intro: 'Ways here = ways <strong>one back</strong> (if the digit is not 0) + ways <strong>two back</strong> (if the pair is 10 to 26).',
  hook: "The last letter took one digit or two.",
  code: ['two_back, one_back = 0, 1', 'for i, digit in enumerate(s):', '    if digit != "0": ways += one_back', '    if 10 <= int(s[i-1:i+1]) <= 26: ways += two_back', '    two_back, one_back = one_back, ways', 'return one_back'],
  quiz: { question: 'How many ways to read "30"?', options: ['0', '1', '2'], answer: 0, right: 'Correct. 0 alone is no letter, and 30 is too big.', wrong: 'Not quite. Can the 0 stand alone? Is there a letter 30?' },
  presets: [
    { label: '226', s: '226', expect: 3 },
    { label: '2101', s: '2101', expect: 1 },
    { label: '1121', s: '1121', expect: 5 },
  ],
  run({ s }: { s: string }, add) {
    const w = [1];
    const draw = (i: number, one = false, two = false) => [cells('digits', ['', ...s], { ...(two ? at('alt', i - 1) : {}), ...at('on', i) }, { sub: false }), cells('ways up to here', ['', ...s].map((_, k) => w[k] ?? ''), { ...(one ? at('on', i - 1) : {}), ...(two ? at('alt', i - 2) : {}), ...at('ok', i) }, { sub: false })];
    add(0, 'There is one way to read nothing: write nothing.', ...draw(0));
    for (let i = 1; i <= s.length; i++) {
      const d = s[i - 1], pair = i > 1 ? +s.slice(i - 2, i) : 0;
      const one = d !== '0', two = pair >= 10 && pair <= 26;
      w[i] = (one ? w[i - 1] : 0) + (two ? w[i - 2] : 0);
      const a = one ? `${d} alone is a letter: +${w[i - 1]}.` : '0 alone is no letter.';
      const b = i === 1 ? '' : two ? ` ${pair} is a letter too: +${w[i - 2]}.` : ` ${s.slice(i - 2, i)} is not a letter.`;
      add(two ? 3 : 2, `${a}${b} Total ${w[i]}.`, ...draw(i, one, two));
    }
    add(5, `${w[s.length]} way${w[s.length] === 1 ? '' : 's'} to read ${s}.`, ...draw(s.length));
    return w[s.length];
  },
});
