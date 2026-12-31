import { problem, grid } from '../kit.ts';

export default problem({
  kicker: 'Pattern table',
  title: 'Skip the star or use it once more?',
  intro: 'At <strong>x*</strong>: skip the pair, or use up one letter and <strong>stay</strong>.',
  hook: "Star: skip the pair, or eat one and stay.",
  code: ['def fits(i, j):', '    if j == len(p): return i == len(s)', '    first = i < len(s) and p[j] in (s[i], ".")', '    if p[j + 1] is "*":', '        return fits(i, j + 2) or (first and fits(i + 1, j))', '    return first and fits(i + 1, j + 1)'],
  quiz: { question: 'Does "a*" fit the empty string?', options: ['Yes', 'No'], answer: 0, right: 'Correct. Zero times is allowed, so skip the pair.', wrong: 'Not quite. The star also allows zero repeats.' },
  presets: [
    { label: 'aab / c*a*b', s: 'aab', p: 'c*a*b', expect: true },
    { label: 'aaa / a*a', s: 'aaa', p: 'a*a', expect: true },
    { label: 'ab / .*c', s: 'ab', p: '.*c', expect: false },
  ],
  run({ s, p }: { s: string; p: string }, add) {
    const tok = p.match(/.\*?/g) ?? [];
    const t: (boolean | null)[][] = Array.from({ length: s.length + 1 }, () => Array(tok.length + 1).fill(null));
    const draw = (i: number, j: number, from: string[] = []) => grid('does the rest fit? (string down, pattern across)', t.map((r) => r.map((v) => (v === null ? '' : v ? '✓' : '·'))), (r, c) => (r === i && c === j ? (t[r][c] ? 'ok' : 'bad') : from.includes(`${r},${c}`) ? 'alt' : ''), { rowHead: [...s, 'end'], colHead: [...tok, 'end'] });
    for (let i = 0; i <= s.length; i++) t[i][tok.length] = i === s.length;
    add(1, 'The pattern is used up. That fits only if the string is used up as well.', draw(s.length, tok.length));
    for (let j = tok.length - 1; j >= 0; j--) for (let i = s.length; i >= 0; i--) {
      const x = tok[j], first = i < s.length && (x[0] === '.' || x[0] === s[i]), rest = i < s.length ? `"${s.slice(i)}"` : 'the empty rest';
      if (x.length === 2) {
        const skip = !!t[i][j + 1], use = first && !!t[i + 1][j];
        t[i][j] = skip || use;
        add(4, `${x} against ${rest}: ${skip ? 'skip it, and the rest fits.' : use ? `use it for ${s[i]} and stay. That fits.` : first ? 'neither skipping nor using it works.' : `skipping doesn't fit, and ${i < s.length ? `${s[i]} is the wrong letter` : 'there is nothing to use it for'}.`}`, draw(i, j, first ? [`${i},${j + 1}`, `${i + 1},${j}`] : [`${i},${j + 1}`]));
      } else {
        t[i][j] = first && !!t[i + 1][j + 1];
        add(5, `${x} against ${rest}: ${t[i][j] ? 'the letter fits, and so does the rest.' : first ? 'the letter fits, but the rest does not.' : i < s.length ? `${s[i]} is the wrong letter.` : 'a letter is missing.'}`, draw(i, j, first ? [`${i + 1},${j + 1}`] : []));
      }
    }
    return !!t[0][0];
  },
});
