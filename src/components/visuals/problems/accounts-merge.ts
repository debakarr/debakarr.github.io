import { problem, cells, table } from '../kit.ts';

export default problem({
  kicker: 'Union-find',
  title: 'Who has used this address before?',
  intro: 'A new address gets an <strong>owner</strong>. If it shows up again, <strong>join</strong> the two accounts.',
  hook: "A shared address joins two accounts.",
  code: ['leader = every account leads itself', 'for each account i, for each email:', '    new address: owner[email] = i', '    known address: join i with its owner', 'collect the addresses by leader, sorted'],
  quiz: { question: 'Two accounts are both called Ann but share no address. Merge them?', options: ['Yes', 'No'], answer: 1, right: 'Correct. Only an address is proof.', wrong: 'Not quite. Many people share a name.' },
  presets: [
    { label: 'three people', acc: [['Ann', 'a@x', 'b@x'], ['Ann', 'c@x'], ['Ann', 'b@x', 'd@x'], ['Bob', 'e@x']], expect: ['Ann: a@x b@x d@x', 'Ann: c@x', 'Bob: e@x'] },
    { label: 'joined late', acc: [['Cem', 'a@x'], ['Cem', 'b@x'], ['Cem', 'b@x', 'a@x']], expect: ['Cem: a@x b@x'] },
  ],
  run({ acc }: { acc: string[][] }, add) {
    const lead = acc.map((_, i) => i), owner = new Map<string, number>();
    const find = (i: number): number => (lead[i] === i ? i : find(lead[i]));
    const draw = (i = -1, mail = '', j = -1) => [cells('accounts (small: leader)', acc.map((a, k) => `${a[0]} ${k}`), (k) => (k === i ? 'on' : k === j ? 'alt' : ''), { sub: (k) => `${find(k)}` }), i >= 0 ? cells(`addresses of account ${i}`, acc[i].slice(1), (k) => (acc[i][k + 1] === mail ? 'on' : ''), { sub: false }) : '', table('owner', [...owner], mail)];
    add(0, 'At first, every account is a group of its own.', ...draw());
    acc.forEach(([, ...mails], i) => mails.forEach((mail) => {
      const j = owner.get(mail);
      if (j === undefined) { owner.set(mail, i); add(2, `${mail} is new. It belongs to account ${i}.`, ...draw(i, mail)); return; }
      const a = find(i), b = find(j);
      lead[a] = b;
      add(3, a === b ? `${mail} is known, and the accounts are together already.` : `${mail} is known from account ${j}. The same person: join them under ${b}.`, ...draw(i, mail, j));
    }));
    const groups = new Map<number, string[]>();
    for (const [mail, i] of owner) groups.set(find(i), [...(groups.get(find(i)) ?? []), mail]);
    const res = [...groups].map(([i, m]) => `${acc[i][0]}: ${m.sort().join(' ')}`);
    add(4, `Collect the addresses by leader: ${res.length} ${res.length === 1 ? 'person' : 'people'}.`, ...draw(), ...[...groups].map(([i, m]) => table('', [[acc[i][0], m.join(' ')]])));
    return res;
  },
});
