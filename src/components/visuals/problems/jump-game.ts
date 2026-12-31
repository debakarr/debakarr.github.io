import { problem, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Greedy',
  title: 'How far can you get by now?',
  intro: 'Reachable squares form one block. Each square may push its <strong>right edge</strong> further.',
  hook: "How far can I get so far?",
  code: ['reach = 0', 'for i, jump in enumerate(nums):', '    if i > reach: return False', '    reach = max(reach, i + jump)', 'return True'],
  quiz: { question: 'nums = [1, 0, 5]. Can you reach the end?', options: ['Yes', 'No'], answer: 1, right: 'Correct. You are stuck on the 0, and the 5 is out of reach.', wrong: 'Not quite. Where can you go from the first square?' },
  presets: [
    { label: '2 3 1 1 4', nums: [2, 3, 1, 1, 4], expect: true },
    { label: 'zero trap', nums: [3, 2, 1, 0, 4], expect: false },
    { label: 'jump the zero', nums: [2, 0, 0], expect: true },
  ],
  run({ nums }: { nums: number[] }, add) {
    let reach = 0;
    const draw = (i: number, m: State = 'on') => [cells('longest jump', nums, (k) => (k === i ? m : k <= reach ? 'ok' : '')), vars({ reach })];
    add(0, 'You stand on square 0. Nothing else is reachable yet.', ...draw(-1));
    for (let i = 0; i < nums.length; i++) {
      if (i > reach) { add(2, `Square ${i} is beyond ${reach}. Nobody can get here: return False.`, ...draw(i, 'bad')); return false; }
      const old = reach;
      reach = Math.max(reach, i + nums[i]);
      add(3, `From square ${i} you get as far as ${i} + ${nums[i]} = ${i + nums[i]}. ${reach > old ? `The edge moves to ${reach}.` : 'The edge stays.'}`, ...draw(i));
    }
    add(4, 'Every square was inside the block, the last one too. Return True.', ...draw(-1));
    return true;
  },
});
