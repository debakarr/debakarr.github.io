import { problem, grid, type Value } from '../kit.ts';

export default problem({
  kicker: 'Convolution',
  title: 'What does the window see?',
  intro: 'Average of the <strong>3 × 3 window</strong>, always read from the <strong>original</strong> picture.',
  hook: "Each pixel becomes the average of its window.",
  code: ['for every pixel (r, c):', '    window = the cells around it that exist', '    out[r][c] = sum(window) // len(window)', 'return out'],
  quiz: { question: 'How many cells does the window have at a corner?', options: ['9', '6', '4'], answer: 2, right: 'Correct. The pixel itself and three neighbours.', wrong: 'Not quite. Draw the corner: what lies outside?' },
  presets: [
    { label: 'one bright pixel', img: [[0, 0, 0], [0, 90, 0], [0, 0, 0]], expect: [[22, 15, 22], [15, 10, 15], [22, 15, 22]] },
    { label: 'an edge', img: [[10, 10, 90, 90], [10, 10, 90, 90]], expect: [[10, 36, 63, 90], [10, 36, 63, 90]] },
  ],
  run({ img }: { img: number[][] }, add) {
    const out: Value[][] = img.map((r) => r.map(() => ''));
    const draw = (r = -9, c = -9) => [`<div class="kit-pair">${grid('original', img, (y, x) => (y === r && x === c ? 'on' : Math.abs(y - r) < 2 && Math.abs(x - c) < 2 ? 'alt' : ''))}${grid('smoothed', out, (y, x) => (y === r && x === c ? 'ok' : ''))}</div>`];
    add(0, 'The original stays as it is. The new values go into a second grid.', ...draw());
    img.forEach((row, r) => row.forEach((_, c) => {
      const win = img.flatMap((q, y) => q.filter((_v, x) => Math.abs(y - r) < 2 && Math.abs(x - c) < 2));
      const sum = win.reduce((a, b) => a + b, 0), v = Math.floor(sum / win.length);
      out[r][c] = v;
      add(2, `Row ${r}, column ${c}: ${win.length} cells with the sum ${sum}. ${sum} // ${win.length} = ${v}.`, ...draw(r, c));
    }));
    add(3, 'The contrast is softer: that is a blur.', ...draw());
    return out;
  },
});
