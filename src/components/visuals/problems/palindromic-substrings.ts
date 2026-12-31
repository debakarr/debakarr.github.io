import { problem, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Expand from the middle',
  title: 'How many palindromes share this middle?',
  intro: 'Every step outward that <strong>still matches</strong> is one more palindrome.',
  hook: "Count each step outward.",
  code: ['for middle in range(len(s)):', '    for left, right in ((middle, middle), (middle, middle + 1)):', '        while both inside and s[left] == s[right]:', '            count += 1; left -= 1; right += 1', 'return count'],
  quiz: { question: 'How many palindromes does "abc" have?', options: ['0', '1', '3'], answer: 2, right: 'Correct. Every single letter is one.', wrong: 'Not quite. Does one letter read the same both ways?' },
  presets: [
    { label: 'aaa', s: 'aaa', expect: 6 },
    { label: 'abba', s: 'abba', expect: 6 },
    { label: 'abc', s: 'abc', expect: 3 },
  ],
  run({ s }, add) {
    let count = 0;
    const draw = (l: number, r: number, m: State) => [cells('s', [...s], (i) => (i >= l && i <= r ? m : '')), vars({ count })];
    add(0, 'Nothing counted yet.', ...draw(-5, -5, ''));
    for (let mid = 0; mid < s.length; mid++) for (const [a, b] of [[mid, mid], [mid, mid + 1]]) {
      let l = a, r = b;
      while (l >= 0 && r < s.length && s[l] === s[r]) { count++; add(3, `"${s.slice(l, r + 1)}" is a palindrome. That makes ${count}.`, ...draw(l, r, 'ok')); l--; r++; }
      if (l >= 0 && r < s.length) add(2, `${s[l]} and ${s[r]} differ. This middle is finished.`, ...draw(l, r, 'bad'));
    }
    add(4, `${count} palindromes in total.`, ...draw(-5, -5, ''));
    return count;
  },
});
