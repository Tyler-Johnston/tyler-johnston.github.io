import { useEffect, useRef, useState } from 'react';
import { UnstyledButton } from '@mantine/core';
import { IconPlayerPauseFilled, IconPlayerPlayFilled } from '@tabler/icons-react';
import { CYAN, GREEN, ORBS, PINK, WIDTH, drawFloor, drawOrb, drawSnake, type Point } from './snakeArt';

const HEIGHT = 44;
const MIDDLE = HEIGHT / 2;
/** How often the orbs pop again, in seconds. */
const ORB_CYCLE = 4;
const TURN = 2 * Math.PI;

const snakes = [
  { colors: PINK, headAt: 62 },
  { colors: GREEN, headAt: 122 },
  { colors: CYAN, headAt: 182 },
];

/** How fast the snakes travel, in pixels a second. */
const SPEED = 24;

/**
 * A body following a winding path, as points one pixel apart starting at the head.
 * The view keeps up with the snakes, so the path and the floor slide back past them.
 */
function slither(headAt: number, time: number) {
  const wave = (x: number) => ((x + time * SPEED) / 32) * TURN;
  const points: Point[] = [];
  for (let x = headAt; points.length < 50; ) {
    points.push([x, MIDDLE + 5 * Math.sin(wave(x))]);
    x -= 1 / Math.hypot(1, ((5 * TURN) / 32) * Math.cos(wave(x)));
  }
  return points;
}

function draw(context: CanvasRenderingContext2D, art: 'snakes' | 'orbs', time: number) {
  drawFloor(context, art === 'snakes' ? time * SPEED : 0);
  if (art === 'snakes') {
    snakes.forEach(({ colors, headAt }, i) => drawSnake(context, slither(headAt, time), 0, time + i * 2 / 3, colors));
    return;
  }
  ORBS.forEach((_, i) => {
    // Each pops in turn, then grows back
    const popped = (time % ORB_CYCLE) - 0.4 - i * 0.4;
    const at: Point = [(WIDTH * (i + 0.5)) / ORBS.length, MIDDLE + 3 * Math.sin((time / 2 + i / 3) * TURN)];
    drawOrb(context, at, i, popped < 0 ? ORB_CYCLE : popped, 0.7);
  });
}

/** Moving pixel art for the top of a card, with a pause button. It moves only while on screen. */
export function PartsBanner({ art }: { art: 'snakes' | 'orbs' }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const time = useRef(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    draw(context, art, time.current);
    if (!playing) return;

    let frame = 0;
    let previous = 0;
    const step = (now: number) => {
      // A long gap means the tab was hidden
      if (previous) time.current += Math.min(now - previous, 100) / 1000;
      previous = now;
      draw(context, art, time.current);
      frame = requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [art, playing]);

  const Icon = playing ? IconPlayerPauseFilled : IconPlayerPlayFilled;
  return (
    <div className="parts-banner">
      <canvas ref={ref} width={WIDTH} height={HEIGHT} aria-hidden="true" />
      <UnstyledButton
        className="looping-clip__toggle"
        onClick={() => setPlaying(!playing)}
        aria-label={`${playing ? 'Pause' : 'Play'} the ${art}`}
      >
        <Icon size={14} aria-hidden="true" />
      </UnstyledButton>
    </div>
  );
}
