// Playback logic shared by every visual built on StepPlayer.astro.
// A visual supplies its presets, a pure step builder and a function that
// returns the stage HTML for one step.

export interface Step {
  /** Index of the highlighted code line. */
  code: number;
  caption: string;
}

// Update `from` to match `to` in place, so elements that persist between
// steps keep their identity and their CSS transitions run.
function morph(from: Node, to: Node) {
  // Children with a data-key follow their key, so reordered items move instead of changing value.
  const keyed = new Map([...from.children].filter((c) => c.hasAttribute('data-key')).map((c) => [c.getAttribute('data-key'), c]));
  if (keyed.size) {
    [...to.children].forEach((n, i) => {
      const match = keyed.get(n.getAttribute('data-key'));
      if (match && from.children[i] !== match) from.insertBefore(match, from.children[i] ?? null);
    });
  }
  const next = [...to.childNodes];
  const prev = [...from.childNodes];
  next.forEach((n, i) => {
    const p = prev[i];
    if (!p) {
      from.appendChild(n);
    } else if (p.nodeName !== n.nodeName) {
      from.replaceChild(n, p);
    } else if (p instanceof Element && n instanceof Element) {
      for (const { name } of [...p.attributes]) if (!n.hasAttribute(name)) p.removeAttribute(name);
      for (const { name, value } of [...n.attributes]) if (p.getAttribute(name) !== value) p.setAttribute(name, value);
      morph(p, n);
    } else if (p.nodeValue !== n.nodeValue) {
      p.nodeValue = n.nodeValue;
    }
  });
  prev.slice(next.length).forEach((p) => p.remove());
}

export function mount<P, S extends Step>(
  root: HTMLElement,
  presets: P[],
  build: (preset: P) => S[],
  draw: (step: S, preset: P) => string,
) {
  if (root.dataset.init) return;
  root.dataset.init = '1';

  const role = <T extends HTMLElement>(name: string) => root.querySelector<T>(`[data-role="${name}"]`)!;
  const stage = role('stage');
  const caption = role('caption');
  const slider = role<HTMLInputElement>('slider');
  const stepLabel = role('step-label');
  const speed = role<HTMLSelectElement>('speed');
  const feedback = role('quiz-feedback');
  const playButton = root.querySelector<HTMLButtonElement>('[data-action="play"]')!;
  const codeRows = [...root.querySelectorAll<HTMLElement>('[data-code]')];
  const presetButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-preset]')];
  const quizButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-quiz]')];

  let preset = presets[0];
  let steps = build(preset);
  let idx = 0;
  let timer: ReturnType<typeof setInterval> | undefined;

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const keyedItems = () => [...stage.querySelectorAll<HTMLElement>('[data-key]')];
  function slide(el: HTMLElement, old?: DOMRect) {
    if (!old) return;
    const now = el.getBoundingClientRect();
    const dx = old.left - now.left;
    const dy = old.top - now.top;
    if (dx || dy) el.animate([{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }], { duration: 350, easing: 'ease' });
  }

  function render() {
    const step = steps[idx];
    const next = document.createElement('div');
    next.innerHTML = draw(step, preset);
    const before = new Map(keyedItems().map((el) => [el.dataset.key, el.getBoundingClientRect()]));
    morph(stage, next);
    if (!calm.matches) keyedItems().forEach((el) => slide(el, before.get(el.dataset.key)));
    caption.textContent = `Step ${idx + 1}/${steps.length}: ${step.caption}`;
    slider.max = String(steps.length - 1);
    slider.value = String(idx);
    stepLabel.textContent = `${idx + 1} / ${steps.length}`;
    codeRows.forEach((row, i) => row.classList.toggle('is-on', i === step.code));
  }
  function stop() {
    clearInterval(timer);
    timer = undefined;
    playButton.textContent = 'Play';
  }
  function goTo(i: number) {
    stop();
    idx = Math.min(steps.length - 1, Math.max(0, i));
    render();
  }
  function play() {
    if (idx >= steps.length - 1) idx = 0;
    render();
    playButton.textContent = 'Pause';
    timer = setInterval(() => {
      // The page can be swapped out by a view transition while playing.
      if (!root.isConnected) return stop();
      idx++;
      render();
      if (idx >= steps.length - 1) stop();
    }, Number(speed.value));
  }

  const actions: Record<string, () => void> = {
    prev: () => goTo(idx - 1),
    next: () => goTo(idx + 1),
    reset: () => goTo(0),
    play: () => (timer ? stop() : play()),
  };
  root.querySelectorAll<HTMLElement>('[data-action]').forEach((b) => {
    b.addEventListener('click', () => actions[b.dataset.action!]());
  });
  slider.addEventListener('input', () => goTo(Number(slider.value)));
  speed.addEventListener('change', () => {
    if (timer) {
      stop();
      play();
    }
  });
  root.addEventListener('keydown', (e) => {
    // The slider and the select already use the arrow keys.
    if (e.target === slider || e.target === speed) return;
    if (e.key === 'ArrowRight') goTo(idx + 1);
    if (e.key === 'ArrowLeft') goTo(idx - 1);
  });

  presetButtons.forEach((b, i) => {
    b.addEventListener('click', () => {
      presetButtons.forEach((x) => {
        x.classList.toggle('is-active', x === b);
        x.setAttribute('aria-pressed', String(x === b));
      });
      preset = presets[i];
      steps = build(preset);
      goTo(0);
    });
  });

  quizButtons.forEach((b) => {
    b.addEventListener('click', () => {
      const right = b.dataset.quiz === 'right';
      quizButtons.forEach((x) => x.classList.remove('is-right', 'is-wrong'));
      b.classList.add(right ? 'is-right' : 'is-wrong');
      feedback.textContent = (right ? feedback.dataset.right : feedback.dataset.wrong) ?? '';
    });
  });

  render();
}

/** Mount every `<StepPlayer name={name}>` now and after each view transition. */
export function mountPlayers<P, S extends Step>(
  name: string,
  presets: P[],
  build: (preset: P) => S[],
  draw: (step: S, preset: P) => string,
) {
  const init = () =>
    document
      .querySelectorAll<HTMLElement>(`[data-stepviz="${name}"]`)
      .forEach((root) => mount(root, presets, build, draw));
  init();
  document.addEventListener('astro:page-load', init);
}
