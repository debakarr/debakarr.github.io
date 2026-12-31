import { problem, at, cells } from '../kit.ts';

export default problem({
  kicker: 'Merge with a heap',
  title: 'Whose newest post is the newest of all?',
  intro: 'Every list is sorted by time already. Compare only the <strong>newest</strong> of each person.',
  hook: "Merge the newest ends of a few sorted lists.",
  code: ['people = following | {me}', 'heap = the newest tweet of each person', 'take the most recent one out of the heap', 'put that person\'s next older tweet in', 'stop when the feed is full'],
  quiz: { question: 'You follow 3 people. How many entries does the heap hold at most?', options: ['4', '10', 'All their tweets'], answer: 0, right: 'Correct. One for each of them, and one for you.', wrong: 'Not quite. How many tweets per person are in the heap at a time?' },
  presets: [
    { label: 'three people', posts: { me: [2, 7], Ann: [1, 5, 8], Bob: [3, 4, 6] }, expect: [8, 7, 6] },
    { label: 'one busy friend', posts: { me: [1], Ann: [4, 5, 6], Bob: [2, 3] }, expect: [6, 5, 4] },
  ],
  run({ posts }: { posts: Record<string, number[]> }, add) {
    const left = Object.fromEntries(Object.entries(posts).map(([k, v]) => [k, v.length - 1]));
    const feed: number[] = [];
    const draw = (hot = '') => [
      ...Object.entries(posts).map(([k, v]) => cells(k, v, (i) => (feed.includes(v[i]) ? (k === hot && v[i] === feed[feed.length - 1] ? 'ok' : 'out') : i === left[k] ? 'alt' : ''), { sub: false })),
      cells('feed', feed, at('ok', feed.length - 1), { sub: false }),
    ];
    add(0, 'My own posts belong in the feed too. The newest are on the right.', ...draw());
    add(1, 'Only the newest post of each person goes into the heap (blue).', ...draw());
    while (feed.length < 3) {
      const who = Object.keys(posts).filter((k) => left[k] >= 0).sort((a, b) => posts[b][left[b]] - posts[a][left[a]])[0];
      const t = posts[who][left[who]--];
      feed.push(t);
      add(left[who] >= 0 ? 3 : 2, `${t} from ${who} is the most recent. ${left[who] >= 0 ? `Next in line from ${who}: ${posts[who][left[who]]}.` : `${who} has nothing older.`}`, ...draw(who));
    }
    add(4, `The feed is full: ${feed.join(', ')}. Everything older was never compared.`, ...draw());
    return feed;
  },
});
