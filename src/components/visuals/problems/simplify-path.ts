import { problem, at, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Stack of folders',
  title: 'Which folder are you in now?',
  intro: 'A <strong>name</strong> goes on the stack. <strong>..</strong> takes the last one off. Everything else is ignored.',
  hook: "A folder goes on, two dots take one off.",
  code: ['for part in path.split("/"):', '    if part == "..": pop, if there is anything', '    elif part and part != ".":', '        folders.append(part)', 'return "/" + "/".join(folders)'],
  quiz: { question: 'What does "/../a" become?', options: ['/a', '/../a', 'Error'], answer: 0, right: 'Correct. You can\'t go higher than the top.', wrong: 'Not quite. What does .. do in the top folder?' },
  presets: [
    { label: 'a bit of everything', path: '/home//user/./docs/../pics/', expect: '/home/user/pics' },
    { label: 'all the way up', path: '/a/../../b', expect: '/b' },
    { label: 'three dots', path: '/.../x/..', expect: '/...' },
  ],
  run({ path }: { path: string }, add) {
    const parts = path.split('/'), st: string[] = [];
    const draw = (i: number, m: State = '') => [cells('parts', parts.map((p) => p || '·'), (k) => (k === i ? 'on' : k < i ? 'out' : ''), { sub: false }), cells('folders', st, at(m, st.length - 1), { sub: false }), vars({ path: `/${st.join('/')}` })];
    add(0, 'Split at the slashes. A dot in the middle stands for an empty part.', ...draw(-1));
    parts.forEach((p, i) => {
      if (p === '..') { const x = st.pop(); add(1, x ? `.. leaves the folder ${x}.` : '.. at the top. There is nothing above it.', ...draw(i)); }
      else if (!p || p === '.') add(2, p ? '. is the folder you\'re in. Nothing changes.' : 'An empty part, from a slash at the edge or a double one. Skip it.', ...draw(i));
      else { st.push(p); add(3, `Go into ${p}.`, ...draw(i, 'ok')); }
    });
    const res = `/${st.join('/')}`;
    add(4, `Join everything: ${res}.`, ...draw(parts.length));
    return res;
  },
});
