import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@mantine/hooks';

// Light-to-heavy characters: denser glyphs read as higher, brighter ground.
const RAMP = ' .:-=+*oa#%@';
// 15px Geist Mono advances 9px per character.
const FONT = '500 15px "Geist Mono", monospace';
const CELL_WIDTH = 9;
const CELL_HEIGHT = 16;
const FRAME_MS = 60;
const SHADE_OPACITY = [0.1, 0.2, 0.34, 0.52, 0.8];
const NARROW_WIDTH = 820;

function terrainHeight(u: number, v: number, t: number) {
  return (
    Math.sin(u * 3.1 + t * 0.5 + v * 1.7) * 0.34 +
    Math.sin(u * 7.3 - v * 3.1 + t * 0.33) * 0.2 +
    Math.sin(u * 13.7 + v * 6.1 - t * 0.27) * 0.1 +
    Math.sin((u + v) * 4.6 + t * 0.2) * 0.22
  );
}

// Faint on the left, behind the copy, and strongest on the right.
function createShades(ctx: CanvasRenderingContext2D, width: number) {
  const narrow = width < NARROW_WIDTH;
  return SHADE_OPACITY.map((opacity) => {
    const gradient = ctx.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, `rgba(150, 164, 196, ${opacity * (narrow ? 0.3 : 0.16)})`);
    gradient.addColorStop(0.55, `rgba(150, 164, 196, ${opacity * (narrow ? 0.3 : 0.24)})`);
    gradient.addColorStop(0.8, `rgba(135, 175, 206, ${opacity * (narrow ? 0.34 : 0.8)})`);
    gradient.addColorStop(1, `rgba(76, 143, 199, ${opacity * (narrow ? 0.42 : 1)})`);
    return gradient;
  });
}

/** Decorative animated landscape; fills the top of its nearest positioned ancestor. */
export function AsciiTerrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion(undefined, { getInitialValueInEffect: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let shades: CanvasGradient[] = [];
    let pointer = 0.5;
    let drift = 0.5;
    let time = 0;
    let lastDraw = 0;
    let frame = 0;

    const draw = () => {
      const cols = Math.ceil(width / CELL_WIDTH);
      const rows = Math.ceil(height / CELL_HEIGHT);
      const aspect = width / height;
      const t = time * 0.00035;
      ctx.clearRect(0, 0, width, height);

      for (let row = 0; row < rows; row++) {
        const v = (row / rows) * 2.1;
        const lines = shades.map(() => new Array<string>(cols).fill(' '));
        for (let col = 0; col < cols; col++) {
          const u = (col / cols) * aspect * 1.15 + (drift - 0.5) * 0.5;
          const z = terrainHeight(u, v, t);
          const slope = z - terrainHeight(u - 0.045, v - 0.05, t);
          const level = Math.max(0, Math.min(0.999, 0.42 + z * 0.42 + slope * 2.6));
          lines[Math.floor(level * shades.length)][col] = RAMP[Math.floor(level * RAMP.length)];
        }
        lines.forEach((line, i) => {
          const text = line.join('');
          if (!text.trim()) return;
          ctx.fillStyle = shades[i];
          ctx.fillText(text, 0, row * CELL_HEIGHT);
        });
      }
    };

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.font = FONT;
      ctx.textBaseline = 'top';
      shades = createShades(ctx, width);
      draw();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const elapsed = now - lastDraw;
      if (elapsed < FRAME_MS) return;
      lastDraw = now;
      // Cap the step so returning to the page resumes instead of jumping.
      time += Math.min(elapsed, FRAME_MS * 2);
      drift += (pointer - drift) * 0.07;
      draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer = event.clientX / window.innerWidth;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    let active = true;
    document.fonts.load(FONT).then(
      () => active && resize(),
      () => undefined
    );

    // Animate only while on screen.
    const visibility = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      if (entries[entries.length - 1].isIntersecting) frame = requestAnimationFrame(tick);
    });
    if (!reducedMotion) {
      visibility.observe(canvas);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="ascii-terrain" aria-hidden="true" />;
}
