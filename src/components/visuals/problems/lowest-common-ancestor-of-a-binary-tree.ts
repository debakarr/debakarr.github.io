import { problem, at, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Tree recursion',
  title: 'What do your two sides report?',
  intro: 'Report yourself if you\'re one of them. If <strong>both sides</strong> report something, <strong>you</strong> are the answer.',
  hook: "Found on both sides? Then it's me.",
  code: ['if root is None or root is p or root is q: return root', 'left = search(root.left)', 'right = search(root.right)', 'if left and right: return root', 'return left or right'],
  quiz: { question: 'The left side reports 5, the right side nothing. What do you report?', options: ['Yourself', '5', 'Nothing'], answer: 1, right: 'Correct. Just pass it on.', wrong: 'Not quite. Only when both sides report something is it you.' },
  presets: [
    { label: '6 and 4', t: [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p: 6, q: 4, expect: 5 },
    { label: '5 and 4', t: [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p: 5, q: 4, expect: 5 },
    { label: '7 and 8', t: [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p: 7, q: 8, expect: 3 },
  ],
  run({ t, p, q }: { t: (number | null)[]; p: number; q: number }, add) {
    const said: Record<number, string> = {};
    const draw = (i = -1, m: State = 'on') => tree('what each node reports', t, { ...at('alt', t.indexOf(p), t.indexOf(q)), ...(i >= 0 ? at(m, i) : {}) }, said);
    add(0, `Look for ${p} and ${q}. Every node asks its left and right side.`, draw());
    const go = (i: number): number | null => {
      if (t[i] == null) return null;
      if (t[i] === p || t[i] === q) { said[i] = `${t[i]}`; add(0, `${t[i]} is one of the two. It reports itself and looks no further.`, draw(i, 'ok')); return t[i]; }
      const l = go(2 * i + 1), r = go(2 * i + 2);
      const res = l !== null && r !== null ? t[i] : l ?? r;
      said[i] = res === null ? '–' : `${res}`;
      const both = l !== null && r !== null;
      add(both ? 3 : 4, both ? `${t[i]} hears ${l} from the left and ${r} from the right. The paths meet here.` : res === null ? `${t[i]} hears nothing from below. It reports nothing.` : `${t[i]} hears ${res} from one side only and passes it on.`, draw(i, both ? 'ok' : 'on'));
      return res;
    };
    const res = go(0);
    add(4, `${res} arrives at the top. That is the answer.`, draw(t.indexOf(res), 'ok'));
    return res;
  },
});
