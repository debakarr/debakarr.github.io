// Checks that each LeetCode visual ends on the right answer and only
// highlights code lines that exist. Run with `npm run check:steps`.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as v from '../src/components/visuals/leetcodeSteps.ts';

const linesIn = (name) => {
  const source = readFileSync(new URL(`../src/components/visuals/${name}Visualizer.astro`, import.meta.url), 'utf8');
  return source.match(/code=\{\[\n([\s\S]*?)\n  \]\}/)[1].split('\n').length;
};

function check(name, presets, build, answer, expected) {
  const lines = linesIn(name);
  assert.equal(presets.length, expected.length, `${name}: one expected answer per preset`);
  presets.forEach((preset, i) => {
    const steps = build(preset);
    assert.deepEqual(answer(steps.at(-1), preset), expected[i], `${name} "${preset.label}"`);
    for (const step of steps) assert.ok(step.code >= 0 && step.code < lines, `${name}: no code line ${step.code}`);
  });
}

check('BinarySearch', v.searchPresets, v.searchSteps, (s) => s.answer, [4, -1, 7]);
check('ValidParentheses', v.bracketPresets, v.bracketSteps, (s) => s.answer, [true, false, false, false]);
check('Islands', v.islandPresets, v.islandSteps, (s) => s.count, [3, 1, 5]);
check('MergeIntervals', v.intervalPresets, v.intervalSteps, (s) => s.merged, [
  [[1, 6], [8, 10], [15, 18]],
  [[1, 5]],
  [[1, 12], [14, 16]],
]);
check('ClimbingStairs', v.stairPresets, v.stairSteps, (s, p) => s.ways[p.n], [8, 34, 1]);
check('LinkedListCycle', v.cyclePresets, v.cycleSteps, (s) => s.answer, [true, true, false]);
console.log('LeetCode visuals: all presets end on the right answer.');

// Visuals in ./problems: one file per post, checked against each preset's `expect`.
import { existsSync, readdirSync } from 'node:fs';
import { buildSteps } from '../src/components/visuals/kit.ts';

const dir = new URL('../src/components/visuals/problems/', import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith('.ts'));
const failures = [];
for (const file of files) {
  const slug = file.slice(0, -3);
  try {
    const { default: p } = await import(new URL(file, dir));
    assert.ok(existsSync(new URL(`../src/content/posts/leetcode/${slug}.mdx`, import.meta.url)), 'no post');
    assert.ok(p.quiz.options[p.quiz.answer], 'quiz answer out of range');
    for (const preset of p.presets) {
      const { steps, answer } = buildSteps(p, preset);
      assert.deepEqual(answer, preset.expect, `preset "${preset.label}"`);
      assert.ok(steps.length > 1 && steps.length <= 60, `preset "${preset.label}" has ${steps.length} steps`);
      steps.forEach((s, i) => {
        assert.ok(p.code[s.code] !== undefined, `step ${i + 1} points at code line ${s.code}`);
        assert.ok(s.caption && s.html, `step ${i + 1} is empty`);
        assert.ok(!/undefined|NaN|\[object/.test(s.caption + s.html), `step ${i + 1} shows undefined, NaN or an object`);
      });
    }
  } catch (error) {
    failures.push(`${slug}: ${error.message}`);
  }
}
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`LeetCode problems: ${files.length} visuals checked.`);
