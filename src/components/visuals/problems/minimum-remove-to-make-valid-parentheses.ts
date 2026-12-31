import { problem, at, cells } from '../kit.ts';

export default problem({
  kicker: 'Stack of positions',
  title: 'Who has no partner?',
  intro: 'Open brackets <strong>wait</strong>. A closing one without anyone waiting must go, and so must whoever is still waiting at the end.',
  hook: "Delete whoever finds no partner.",
  code: ['for i, ch in enumerate(s):', '    "(": waiting.append(i)', '    ")" and someone is waiting: waiting.pop()', '    ")" and nobody is waiting: delete it', 'delete everyone still waiting', 'return what is left'],
  quiz: { question: 'How many brackets must go in "))(("?', options: ['0', '2', '4'], answer: 2, right: 'Correct. None of them has a partner on the right side.', wrong: 'Not quite. A ) needs a ( to its left.' },
  presets: [
    { label: 'a)b(c)d(', s: 'a)b(c)d(', expect: 'ab(c)d' },
    { label: 'nested', s: '((x)y', expect: '(x)y' },
    { label: 'nothing left', s: '))((', expect: '' },
  ],
  run({ s }: { s: string }, add) {
    const wait: number[] = [], gone = new Set<number>(), done = new Set<number>();
    const draw = (i: number) => [cells('s', [...s], (k) => (gone.has(k) ? 'bad' : k === i ? 'on' : wait.includes(k) ? 'alt' : done.has(k) ? 'ok' : '')), cells('waiting (positions)', wait, at('alt', wait.length - 1), { sub: false })];
    [...s].forEach((c, i) => {
      if (c === '(') { wait.push(i); add(1, `An open bracket. Position ${i} waits for a partner.`, ...draw(i)); }
      else if (c === ')' && wait.length) { const j = wait.pop()!; done.add(i).add(j); add(2, `Positions ${j} and ${i} are a pair.`, ...draw(i)); }
      else if (c === ')') { gone.add(i); add(3, 'Nobody is waiting. This bracket has to go.', ...draw(i)); }
      else add(0, `${c} is a letter. It stays.`, ...draw(i));
    });
    if (wait.length) { const w = wait.splice(0); w.forEach((i) => gone.add(i)); add(4, `Position${w.length > 1 ? 's' : ''} ${w.join(' and ')} never found a partner. Delete ${w.length > 1 ? 'them' : 'it'}.`, ...draw(-1)); }
    const res = [...s].filter((_, i) => !gone.has(i)).join('');
    add(5, res ? `What is left: "${res}".` : 'Nothing is left. The empty string is valid too.', ...draw(-1));
    return res;
  },
});
