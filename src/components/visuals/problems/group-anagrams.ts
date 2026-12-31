import { problem, cells, table } from '../kit.ts';

export default problem({
  kicker: 'Hash map of groups',
  title: 'What label would all anagrams share?',
  intro: 'Sort the letters of a word and you get a <strong>label</strong> that all its anagrams have in common.',
  hook: "Same letters, same label.",
  code: ['groups = defaultdict(list)', 'for word in strs:', '    label = "".join(sorted(word))', '    groups[label].append(word)', 'return list(groups.values())'],
  quiz: { question: 'Which of these could NOT be the label?', options: ['Sorted letters', 'Count of each letter', 'Sum of letter positions'], answer: 2, right: 'Correct. "ad" and "bc" have the same sum but different letters.', wrong: 'Not quite. That one is the same exactly for anagrams. Which option can clash?' },
  presets: [
    { label: 'six words', words: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'], expect: [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']] },
    { label: 'no anagrams', words: ['dog', 'cat', 'cow'], expect: [['dog'], ['cat'], ['cow']] },
  ],
  run({ words }: { words: string[] }, add) {
    const groups = new Map<string, string[]>();
    const draw = (i: number, hot?: string) => [
      cells('words', words, (k) => (k === i ? 'on' : k < i ? 'out' : ''), { sub: false }),
      table('groups', [...groups].map(([k, v]) => [k, v.join(', ')]), hot),
    ];
    add(0, 'No groups yet.', ...draw(-1));
    words.forEach((w, i) => {
      const label = [...w].sort().join('');
      add(2, `${w} sorted is ${label}. That is its label.`, ...draw(i, label));
      const known = groups.has(label);
      groups.set(label, [...(groups.get(label) ?? []), w]);
      add(3, known ? `Label ${label} exists, so ${w} joins that group.` : `First time we see ${label}. Start a new group.`, ...draw(i, label));
    });
    add(4, `${groups.size} groups, and no two words were ever compared.`, ...draw(words.length));
    return [...groups.values()];
  },
});
