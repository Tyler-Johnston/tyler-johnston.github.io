// Light-to-heavy characters a letter passes through before it resolves.
const RAMP = ' .:-=+*oa#%@';
const MONO = '"Geist Mono", monospace';
const MONO_ADVANCE = 0.6;
const SCROLL_TOLERANCE = 40;
// Forming starts here so the first frame already shows characters, not a blank page.
const FORM_START = 0.25;

interface Word {
  text: string;
  id: number;
  x: number;
  width: number;
  baseline: number;
  font: string;
  letterSpacing: string;
  color: string;
  mono: boolean;
}

type Direction = 'form' | 'dissolve';

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

/** Stable pseudo-random number in [0, 1), so each letter keeps its own timing. */
function hash(a: number, b: number) {
  let n = Math.imul(a + 1, 374761393) + Math.imul(b + 1, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

/** Measures every word of `root` that is on screen, in viewport coordinates. */
function measureWords(root: HTMLElement, ctx: CanvasRenderingContext2D) {
  const words: Word[] = [];
  const range = document.createRange();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let id = 0;

  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const parent = node.parentElement;
    if (!parent || !node.data.trim()) continue;
    const style = getComputedStyle(parent);
    const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.font = font;
    const ascent = ctx.measureText('x').fontBoundingBoxAscent;

    // Hyphens are kept at the end of a chunk because lines can break after them.
    for (const match of node.data.matchAll(/[^\s-]+-*|-+/g)) {
      id++;
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      const rect = range.getBoundingClientRect();
      if (!rect.width || rect.bottom < 0 || rect.top > window.innerHeight) continue;
      words.push({
        text: style.textTransform === 'uppercase' ? match[0].toUpperCase() : match[0],
        id,
        x: rect.left,
        width: rect.width,
        baseline: rect.top + ascent,
        font,
        letterSpacing: style.letterSpacing === 'normal' ? '0px' : style.letterSpacing,
        color: style.color,
        mono: style.fontFamily.includes('Mono'),
      });
    }
  }
  return words;
}

function drawWord(ctx: CanvasRenderingContext2D, word: Word, progress: number) {
  const resolved = (seed: number) => clamp01(progress * 1.75 - hash(word.id, seed) * 0.75);
  ctx.fillStyle = word.color;

  if (word.mono) {
    // Fixed-width letters resolve one by one in place.
    const advance = word.width / word.text.length;
    ctx.font = word.font;
    ctx.letterSpacing = '0px';
    for (let i = 0; i < word.text.length; i++) {
      const q = resolved(i);
      ctx.globalAlpha = q >= 1 ? 1 : 0.82;
      const glyph = q >= 1 ? word.text[i] : RAMP[Math.floor(q * RAMP.length)];
      ctx.fillText(glyph, word.x + i * advance, word.baseline);
    }
    return;
  }

  // Proportional words resolve whole; their stand-in is scaled to about the same width.
  const q = resolved(0);
  if (q >= 1) {
    ctx.globalAlpha = 1;
    ctx.font = word.font;
    ctx.letterSpacing = word.letterSpacing;
    ctx.fillText(word.text, word.x, word.baseline);
    return;
  }
  let glyphs = '';
  for (let i = 0; i < word.text.length; i++) {
    glyphs += RAMP[Math.floor(q * (8 + 4 * hash(i, word.id)))];
  }
  ctx.globalAlpha = 0.82;
  // Whole-pixel sizes let words share rasterised glyphs; a size per word stutters on phones.
  const size = Math.max(1, Math.round(word.width / (word.text.length * MONO_ADVANCE)));
  const inset = (word.width - size * word.text.length * MONO_ADVANCE) / 2;
  ctx.font = `400 ${size}px ${MONO}`;
  ctx.letterSpacing = '0px';
  ctx.fillText(glyphs, word.x + inset, word.baseline);
}

/**
 * Plays the on-screen text of `root` forming from, or dissolving into, ASCII.
 * Everything is painted on `canvas` while the real text is hidden with CSS, so the
 * DOM React owns, the layout and what screen readers see never change.
 * Dissolved text stays hidden until the returned function is called, which stops the
 * animation and shows the real text.
 */
export function animateAsciiText(
  root: HTMLElement,
  canvas: HTMLCanvasElement,
  direction: Direction,
  duration: number,
  onDone?: () => void
) {
  const ctx = canvas.getContext('2d');
  const startScroll = window.scrollY;
  let frame = 0;
  let ended = false;

  root.classList.add('ascii-text-hidden');

  const end = () => {
    if (ended) return;
    ended = true;
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', finish);
    canvas.style.display = 'none';
  };
  const stop = () => {
    end();
    root.classList.remove('ascii-text-hidden');
  };
  const finish = () => {
    if (ended) return;
    if (direction === 'form') stop();
    else end();
    onDone?.();
  };
  // Only on-screen words are painted, so moving away shows the real text at once.
  const onScroll = () => {
    if (Math.abs(window.scrollY - startScroll) > SCROLL_TOLERANCE) finish();
  };

  const start = () => {
    if (ended) return;
    if (!ctx) {
      finish();
      return;
    }
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.style.display = 'block';
    canvas.style.top = '0px';
    canvas.style.top = `${-canvas.getBoundingClientRect().top}px`;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);

    const words = measureWords(root, ctx);
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = clamp01((now - startTime) / duration);
      const progress = direction === 'form' ? FORM_START + elapsed * (1 - FORM_START) : 1 - elapsed;
      ctx.clearRect(0, 0, width, height);
      words.forEach((word) => drawWord(ctx, word, progress));
      if (elapsed >= 1) finish();
      else frame = requestAnimationFrame(tick);
    };
    tick(startTime);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', finish);

  // Measuring needs the real fonts, but a slow font must not hold the page back.
  Promise.race([
    Promise.all([
      document.fonts.load(`500 16px ${MONO}`),
      document.fonts.load('400 16px "Instrument Sans"'),
    ]),
    new Promise((resolve) => setTimeout(resolve, 600)),
  ]).then(start, start);

  return stop;
}
