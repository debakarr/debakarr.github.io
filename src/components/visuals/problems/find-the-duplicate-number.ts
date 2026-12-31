import { problem, at, cells, graph, type State } from '../kit.ts';

export default problem({
  kicker: 'Hidden cycle',
  title: 'Which position do two arrows point to?',
  intro: 'Position i points to position <strong>nums[i]</strong>. The duplicate is the <strong>entrance</strong> to the loop.',
  hook: "Follow the numbers like arrows.",
  code: ['slow = fast = 0', 'slow = nums[slow]; fast = nums[nums[fast]]', 'repeat until slow == fast', 'slow = 0', 'while slow != fast: move both by one step', 'return slow'],
  quiz: { question: 'Why can position 0 never be in the loop?', options: ['No number is 0', 'It is the smallest', 'It is checked first'], answer: 0, right: 'Correct. No arrow leads to 0, so you can never come back.', wrong: 'Not quite. What number would have to be in the array to point to it?' },
  presets: [
    { label: '1 3 4 2 2', nums: [1, 3, 4, 2, 2], expect: 2 },
    { label: '3 1 3 4 2', nums: [3, 1, 3, 4, 2], expect: 3 },
    { label: 'longer way in', nums: [2, 5, 1, 1, 3, 4], expect: 1 },
  ],
  run({ nums }: { nums: number[] }, add) {
    let s = 0, f = 0;
    const order = [0];
    while (!order.includes(nums[order[order.length - 1]])) order.push(nums[order[order.length - 1]]);
    const rest = nums.map((_, i) => i).filter((i) => !order.includes(i));
    const start = order.indexOf(nums[order[order.length - 1]]), loop = order.slice(start);
    const pos: Record<string, [number, number]> = {};
    order.slice(0, start).forEach((p, i) => (pos[p] = [3 + i * 7, 10]));
    const cx = 3 + start * 7 + 5;
    loop.forEach((p, i) => { const a = Math.PI + (i / loop.length) * 2 * Math.PI; pos[p] = [cx + Math.cos(a) * 6 + (loop.length > 2 ? 1 : 0), 10 + Math.sin(a) * 6]; });
    rest.forEach((p, i) => (pos[p] = [3 + i * 7, 20]));
    const edges: [number, number][] = nums.map((x, i) => [i, x] as [number, number]).filter(([a, b]) => a !== b);
    const draw = (m: State = 'on') => [cells('nums', nums, { ...at('alt', f), ...at(s === f ? m : 'on', s) }), graph('position → number', { nodes: pos, edges, directed: true }, { ...at('alt', f), ...at(s === f ? m : 'on', s) }, { tags: s === f ? { [s]: 'both' } : { [s]: 'slow', [f]: 'fast' } })];
    add(0, 'Both start at position 0.', ...draw());
    do { s = nums[s]; f = nums[nums[f]]; add(1, `slow goes to ${s}, fast takes two steps to ${f}.`, ...draw()); } while (s !== f);
    add(2, `They meet at ${s}. That is somewhere in the loop, not always the entrance.`, ...draw('alt'));
    s = 0;
    add(3, 'Put slow back at the start. From now on, both take single steps.', ...draw());
    while (s !== f) { s = nums[s]; f = nums[f]; add(4, `slow goes to ${s}, fast to ${f}.`, ...draw()); }
    add(5, `They meet at the entrance. Two arrows lead to ${s}, so ${s} is the duplicate.`, ...draw('ok'));
    return s;
  },
});
