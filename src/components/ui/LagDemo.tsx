import { useEffect, useRef, useState } from 'react';
import { Button, Group, SimpleGrid, Slider, Stack, Text } from '@mantine/core';
import { IconPlayerPauseFilled, IconPlayerPlayFilled } from '@tabler/icons-react';
import { HEIGHT, WIDTH, drawArena, drawOrb, drawPress, drawServerRing, drawSnake, type Point } from './snakeArt';

/** The loop the snake drives around, turning at each corner. */
const CORNERS: Point[] = [[19, 19], [152, 19], [181, 48], [181, 100], [107, 100], [107, 63], [56, 63], [56, 107], [19, 107]];
const SPEED = 66;
const BODY_LENGTH = 92;
/** How often the server sends positions, in seconds, as in the game. */
const UPDATE_EVERY = 0.05;
/** How long a key press stays marked, in seconds. */
const MARK_FOR = 1.1;
/** How long an eaten orb stays away, in seconds. */
const ORB_RETURNS = 4;

const sides = CORNERS.map((from, i) => {
  const to = CORNERS[(i + 1) % CORNERS.length];
  return { from, to, length: Math.hypot(to[0] - from[0], to[1] - from[1]) };
});
/** Distance along the loop of each corner. */
const cornerAt = sides.map((_, i) => sides.slice(0, i).reduce((sum, side) => sum + side.length, 0));
const LOOP = sides.reduce((sum, side) => sum + side.length, 0);

function pointAt(distance: number): Point {
  let left = ((distance % LOOP) + LOOP) % LOOP;
  for (const { from, to, length } of sides) {
    if (left <= length) {
      const part = left / length;
      return [from[0] + (to[0] - from[0]) * part, from[1] + (to[1] - from[1]) * part];
    }
    left -= length;
  }
  return sides[0].from;
}

/** Orbs spread along the loop, away from the corners where the key presses are marked. */
const orbs = Array.from({ length: 12 }, (_, i) => ((i + 0.5) * LOOP) / 12).filter((along) =>
  cornerAt.every((corner) => Math.abs(along - corner) > 12 && LOOP - along > 12)
);

/** Where the last news from the server puts the snake: a round trip old, and only as fresh as the last update. */
const reportedAt = (time: number, lag: number) => (Math.floor(time / UPDATE_EVERY) * UPDATE_EVERY - lag) * SPEED;

/** The player presses a key just as the real snake reaches each corner. */
function lastPress(time: number) {
  const distance = time * SPEED;
  const lap = Math.floor(distance / LOOP) * LOOP;
  const corner = cornerAt.filter((along) => lap + along <= distance).pop() ?? 0;
  return (lap + corner) / SPEED;
}

/** Draws one arena. `pressedAt` is the distance the snake shown had traveled when the key was pressed. */
function draw(canvas: HTMLCanvasElement, time: number, distance: number, pressedAt: number, reported?: number) {
  const context = canvas.getContext('2d');
  if (!context) return;
  drawArena(context);
  orbs.forEach((along, i) => {
    const eaten = (((distance - along) % LOOP) + LOOP) % LOOP;
    drawOrb(context, pointAt(along), i, eaten / SPEED, ORB_RETURNS);
  });
  drawSnake(context, Array.from({ length: BODY_LENGTH }, (_, i) => pointAt(distance - i)), distance, time);
  if (reported !== undefined) drawServerRing(context, pointAt(reported));

  const press = lastPress(time);
  if (time - press < MARK_FOR) {
    const overshoot: Point[] = [];
    for (let along = pressedAt + 9; along <= Math.min(distance, press * SPEED); along += 5) overshoot.push(pointAt(along));
    drawPress(context, pointAt(pressedAt), overshoot, time - press, MARK_FOR);
  }
}

function Arena({ canvasRef, label }: { canvasRef: React.RefObject<HTMLCanvasElement>; label: string }) {
  return <canvas ref={canvasRef} className="lag-arena" width={WIDTH} height={HEIGHT} role="img" aria-label={label} />;
}

/** The same snake and key presses, with and without the client predicting its own moves. */
export function LagDemo() {
  const waitingRef = useRef<HTMLCanvasElement>(null);
  const predictedRef = useRef<HTMLCanvasElement>(null);
  const time = useRef(3.2);
  const [lagMs, setLagMs] = useState(200);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const waiting = waitingRef.current;
    const predicted = predictedRef.current;
    if (!waiting || !predicted) return;
    const lag = lagMs / 1000;

    const drawAll = () => {
      const now = time.current;
      const press = lastPress(now);
      const reported = reportedAt(now, lag);
      draw(waiting, now, reported, reportedAt(press, lag));
      draw(predicted, now, now * SPEED, press * SPEED, reported);
    };
    drawAll();
    if (!playing) return;

    let frame = 0;
    let previous = 0;
    const step = (now: number) => {
      // A long gap means the tab was hidden
      if (previous) time.current += Math.min(now - previous, 100) / 1000;
      previous = now;
      drawAll();
      frame = requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    observer.observe(waiting);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [lagMs, playing]);

  return (
    <Stack gap={28}>
      <SimpleGrid cols={2} spacing={{ base: 12, sm: 28 }}>
        <div>
          <Text className="mono-title" mb={10}>Waiting</Text>
          <Arena canvasRef={waitingRef} label="A snake that turns late, some way past where the key was pressed" />
          <Text size="sm" c="dimmed" lh={1.7} mt={10}>
            If the game waited for the server, every turn would happen late.
          </Text>
        </div>
        <div>
          <Text className="mono-title" mb={10}>Predicting</Text>
          <Arena canvasRef={predictedRef} label="A snake that turns exactly where the key was pressed, ahead of the position the server last reported" />
          <Text size="sm" c="dimmed" lh={1.7} mt={10}>
            What it does instead: turn right away. The ring is the last position the server sent.
          </Text>
        </div>
      </SimpleGrid>
      <div className="lag-controls">
        <Button
          variant="outline"
          onClick={() => setPlaying(!playing)}
          leftSection={playing ? <IconPlayerPauseFilled size={14} /> : <IconPlayerPlayFilled size={14} />}
        >
          {playing ? 'Pause' : 'Play'}
        </Button>
        <div>
          <Group justify="space-between" mb={8}>
            <Text size="sm">Time to the server and back</Text>
            <Text size="sm" ff="monospace">{lagMs} ms</Text>
          </Group>
          <Slider value={lagMs} onChange={setLagMs} min={0} max={400} step={50} label={null} size="lg" radius={26} thumbSize={26} thumbLabel="Time to the server and back, in milliseconds" />
        </div>
      </div>
      <Text size="sm" c="dimmed">
        <Text span inherit c="var(--highlight)" fw={600}>&times;</Text> marks where you saw the snake when you pressed the key. Dots show how far it went before turning.
      </Text>
    </Stack>
  );
}
