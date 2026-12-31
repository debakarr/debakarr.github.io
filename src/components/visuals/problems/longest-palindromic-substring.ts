import { problem, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Expand from the middle',
  title: 'How far does this middle grow?',
  intro: 'Start on a letter, or <strong>between two</strong>, and grow while both sides match.',
  hook: "Start in the middle and grow.",
  code: ['for middle in range(len(s)):', '    for left, right in ((middle, middle), (middle, middle + 1)):', '        while both inside and s[left] == s[right]:', '            left -= 1; right += 1', '        best = longer of best and s[left + 1 : right]', 'return best'],
  quiz: { question: 'Why try (middle, middle + 1) as well?', options: ['For even lengths', 'To be faster', 'For the last letter'], answer: 0, right: 'Correct. "bb" has its middle between two letters.', wrong: 'Not quite. Where is the middle of "abba"?' },
  presets: [
    { label: 'babad', s: 'babad', expect: 'bab' },
    { label: 'cbbd', s: 'cbbd', expect: 'bb' },
    { label: 'racecar', s: 'racecar', expect: 'racecar' },
  ],
  run({ s }, add) {
    let best = '';
    const draw = (l: number, r: number, m: State) => [cells('s', [...s], (i) => (i > l && i < r ? 'ok' : i === l || i === r ? m : '')), vars({ best })];
    add(0, 'Try every middle.', ...draw(-5, -5, ''));
    for (let mid = 0; mid < s.length; mid++) for (const [a, b] of [[mid, mid], [mid, mid + 1]]) {
      let l = a, r = b;
      while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
      const p = s.slice(l + 1, r);
      if (b >= s.length) continue;
      const better = p.length > best.length;
      if (better) best = p;
      const why = l < 0 || r >= s.length ? 'the text ends' : `${s[l]} and ${s[r]} differ`;
      add(p ? 4 : 2, p ? `Middle ${a === b ? `on ${s[mid]}` : `between ${s[a]} and ${s[b]}`}: grows to "${p}", then ${why}.${better ? ' New best.' : ''}` : `Middle between ${s[a]} and ${s[b]}: they differ, nothing to grow.`, ...draw(l, r, 'bad'));
    }
    add(5, `The longest one is "${best}".`, ...draw(-5, -5, ''));
    return best;
  },
});
