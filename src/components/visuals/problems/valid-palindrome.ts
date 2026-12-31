import { problem, ptr, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'Two pointers',
  title: 'What does a pointer do when it lands on a comma?',
  intro: 'Each pointer <strong>skips</strong> anything that is not a letter or digit. Then the ends are compared.',
  hook: "Skip the noise, compare the ends.",
  code: ['left, right = 0, len(s) - 1', 'while left < right:', '    if not s[left].isalnum(): left += 1', '    elif not s[right].isalnum(): right -= 1', '    elif s[left].lower() != s[right].lower(): return False', '    else: left += 1; right -= 1', 'return True'],
  quiz: { question: 'What does " , " (only noise) return?', options: ['True', 'False', 'An error'], answer: 0, right: 'Correct. Nothing is left to disagree, and empty text reads the same both ways.', wrong: 'Not quite. The pointers skip everything and meet. Did anything mismatch?' },
  presets: [
    { label: 'Never odd, or even', s: 'Never odd, or even', expect: true },
    { label: 'race a car', s: 'race a car', expect: false },
  ],
  run({ s }, add) {
    let l = 0, r = s.length - 1;
    const st: Record<number, State> = {};
    const ok = (c: string) => /[a-z0-9]/i.test(c);
    const draw = (m: State = 'on') => cells('s', [...s], (i) => (i === l || i === r ? m : st[i]), { sub: false, tags: ptr({ L: l, R: r }) });
    add(0, 'One pointer on each end.', draw());
    while (l < r) {
      if (!ok(s[l])) { add(2, `"${s[l]}" on the left is noise. Skip it.`, draw('alt')); st[l++] = 'out'; }
      else if (!ok(s[r])) { add(3, `"${s[r]}" on the right is noise. Skip it.`, draw('alt')); st[r--] = 'out'; }
      else if (s[l].toLowerCase() !== s[r].toLowerCase()) { add(4, `${s[l]} and ${s[r]} differ. Return False.`, draw('bad')); return false; }
      else { add(5, `${s[l]} and ${s[r]} match. Move both in.`, draw('ok')); st[l++] = 'ok'; st[r--] = 'ok'; }
    }
    add(6, 'The pointers met without a mismatch. Return True.', draw('ok'));
    return true;
  },
});
