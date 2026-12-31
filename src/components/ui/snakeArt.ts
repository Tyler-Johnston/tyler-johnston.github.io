/** Pixel art for the Multiplayer Snake page, drawn the way the game draws it, with the same colours. */

export type Point = [number, number];

/** The canvas size, in the drawing's own pixels. */
export const WIDTH = 200;
export const HEIGHT = 126;

/** Mixes a colour toward black (0) or white (255). */
function mix(color: string, toward: number, amount: number) {
  const parts = [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
  return `#${parts.map((part) => Math.round(part + (toward - part) * amount).toString(16).padStart(2, '0')).join('')}`;
}

const snakeColors = (body: string) => ({
  body,
  band: mix(body, 0, 0.14),
  shadow: mix(body, 0, 0.32),
  outline: mix(body, 0, 0.7),
  shine: mix(body, 255, 0.45),
});

export const PINK = snakeColors('#ff69b4');
export const GREEN = snakeColors('#9eda4a');
export const CYAN = snakeColors('#42d6e8');

const FLOOR = '#0b0f1c';
const GRID = '#1b2745';
const WALL = '#ff5260';
const PRESS = '#ffce54';
export const ORBS = ['#5eead4', '#fdba74', '#93c5fd', '#f9a8d4', '#fde047', '#c4b5fd'];

const BODY = 13;
const HEAD = 15;
const TAIL = 5;
const TAIL_LENGTH = 37;
const BAND_LENGTH = 8;

const sprites = new Map<string, HTMLCanvasElement>();

/** A hard-edged disc. A lit one leaves out its lower right, so the shadow beneath shows. */
function disc(context: CanvasRenderingContext2D, [x, y]: Point, diameter: number, color: string, lit = false) {
  const key = `${diameter}${color}${lit}`;
  let sprite = sprites.get(key);
  if (!sprite) {
    sprite = document.createElement('canvas');
    sprite.width = diameter;
    sprite.height = diameter;
    const pixels = sprite.getContext('2d');
    if (!pixels) return;
    pixels.fillStyle = color;
    const middle = (diameter - 1) / 2;
    const inside = (px: number, py: number) => Math.hypot(px - middle, py - middle) <= diameter / 2 - 0.1;
    for (let py = 0; py < diameter; py++) {
      for (let px = 0; px < diameter; px++) {
        if (inside(px, py) && (!lit || inside(px + 2, py + 2))) pixels.fillRect(px, py, 1, 1);
      }
    }
    sprites.set(key, sprite);
  }
  context.drawImage(sprite, Math.round(x) - Math.floor(diameter / 2), Math.round(y) - Math.floor(diameter / 2));
}

let hexagons: HTMLCanvasElement | undefined;

/** The hexagon floor, moved left by `scrolled` pixels. It repeats exactly every WIDTH pixels, and is painted once. */
export function drawFloor(context: CanvasRenderingContext2D, scrolled = 0) {
  if (!hexagons) {
    hexagons = document.createElement('canvas');
    hexagons.width = WIDTH;
    hexagons.height = HEIGHT;
    const floor = hexagons.getContext('2d');
    if (!floor) return;
    floor.fillStyle = FLOOR;
    floor.fillRect(0, 0, WIDTH, HEIGHT);

    const across = 40;
    const down = across * Math.sqrt(3);
    const centers: Point[] = [];
    for (let x = -1; x <= WIDTH / across + 1; x++) {
      for (let y = -1; y <= HEIGHT / down + 1; y++) {
        centers.push([x * across, y * down], [(x + 0.5) * across, (y + 0.5) * down]);
      }
    }
    floor.fillStyle = GRID;
    for (let y = 0; y < HEIGHT; y++) {
      for (let x = 0; x < WIDTH; x++) {
        // An edge is wherever two centers are about equally close
        const [nearest, next] = centers.map(([cx, cy]) => Math.hypot(cx - x, cy - y)).sort((a, b) => a - b);
        if (next - nearest < 1) floor.fillRect(x, y, 1, 1);
      }
    }
  }
  const left = -Math.round(scrolled % WIDTH);
  context.drawImage(hexagons, left, 0);
  if (left) context.drawImage(hexagons, left + WIDTH, 0);
}

/** The floor with the glowing wall around it. */
export function drawArena(context: CanvasRenderingContext2D) {
  drawFloor(context);
  context.strokeStyle = WALL;
  context.globalAlpha = 0.07;
  for (let width = 16; width > 2; width -= 3) {
    context.lineWidth = width;
    context.strokeRect(0, 0, WIDTH, HEIGHT);
  }
  context.globalAlpha = 1;
  context.lineWidth = 4;
  context.strokeRect(0, 0, WIDTH, HEIGHT);
}

/** An orb, or the sparks it leaves: `eaten` is how long ago the snake reached it, in seconds. */
export function drawOrb(context: CanvasRenderingContext2D, at: Point, index: number, eaten: number, returnsAfter: number) {
  const color = ORBS[index % ORBS.length];
  if (eaten < 0.4) {
    context.globalAlpha = 1 - eaten / 0.4;
    for (let i = 0; i < 8; i++) {
      const angle = (i + 0.5) * (Math.PI / 4);
      const reach = 7 + eaten * 26 + (i % 2) * 3;
      disc(context, [at[0] + Math.cos(angle) * reach, at[1] + Math.sin(angle) * reach], i % 2 ? 1 : 2, color);
    }
    context.globalAlpha = 1;
  }
  const grown = Math.min((eaten - returnsAfter) / 0.3, 1);
  if (grown <= 0) return;
  context.globalAlpha = 0.09;
  for (const glow of [19, 15, 11]) disc(context, at, glow, color);
  context.globalAlpha = 1;
  const size = 2 * Math.round(grown * 3) + 1;
  disc(context, at, size, color);
  if (size > 3) disc(context, [at[0] - 1, at[1] - 1], 2, '#ffffff');
}

/**
 * The snake, from points one pixel apart starting at the head.
 * `traveled` keeps the bands in place on the body as it moves.
 */
export function drawSnake(context: CanvasRenderingContext2D, body: Point[], traveled: number, seconds: number, colors = PINK) {
  const pieces = body.map((at, i) => {
    const fromTail = Math.min((body.length - i) / TAIL_LENGTH, 1);
    return {
      at,
      diameter: 2 * Math.floor((TAIL + (BODY - TAIL) * Math.sqrt(fromTail)) / 2) + 1,
      color: Math.floor((traveled - i) / BAND_LENGTH) % 2 ? colors.band : colors.body,
    };
  }).reverse();

  context.globalAlpha = 0.02;
  pieces.filter((_, i) => i % 6 === 0).forEach(({ at }) => {
    for (const glow of [35, 29, 23]) disc(context, at, glow, colors.body);
  });
  context.globalAlpha = 1;
  pieces.forEach(({ at, diameter }) => disc(context, at, diameter + 2, colors.outline));
  pieces.forEach(({ at, diameter }) => disc(context, at, diameter, colors.shadow));
  pieces.forEach(({ at, diameter, color }) => disc(context, at, diameter, color, true));
  pieces.forEach(({ at: [x, y], diameter }) => {
    const offset = Math.floor(diameter / 4);
    disc(context, [x - offset, y - offset], diameter > 9 ? 2 : 1, colors.shine);
  });

  const head = body[0];
  const neck = body[3];
  const length = Math.hypot(head[0] - neck[0], head[1] - neck[1]) || 1;
  const forward = [(head[0] - neck[0]) / length, (head[1] - neck[1]) / length];
  const place = (ahead: number, across: number): Point => [
    Math.round(head[0]) + Math.round(forward[0] * ahead - forward[1] * across),
    Math.round(head[1]) + Math.round(forward[1] * ahead + forward[0] * across),
  ];

  // The tongue flicks out for part of every two seconds
  const tongue = Math.round(5 * Math.max(0, Math.sin(seconds * Math.PI) - 0.3));
  for (let i = 1; i <= tongue; i++) {
    const forks = i >= tongue - 1 ? [-1, 1] : [0];
    forks.forEach((across) => disc(context, place(HEAD / 2 + i, across), 1, WALL));
  }

  disc(context, head, HEAD + 2, colors.outline);
  disc(context, head, HEAD, colors.shadow);
  disc(context, head, HEAD, colors.body, true);
  for (const side of [-1, 1]) {
    disc(context, place(3, 4 * side), 7, colors.outline);
    disc(context, place(3, 4 * side), 5, '#ffffff');
    disc(context, place(4, 4 * side), 3, '#12141e');
  }
}

/** Where the server last said the snake was. */
export function drawServerRing(context: CanvasRenderingContext2D, [x, y]: Point) {
  for (const [size, color] of [[4, PINK.outline], [2, '#ffffff']] as const) {
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6;
      disc(context, [x + Math.cos(angle) * 11, y + Math.sin(angle) * 11], size, color);
    }
  }
}

/** Where the key was pressed, and dots along the way from there to the turn. */
export function drawPress(context: CanvasRenderingContext2D, at: Point, overshoot: Point[], age: number, lasts: number) {
  context.globalAlpha = Math.min(1, (lasts - age) / 0.3);
  for (const [size, color] of [[4, FLOOR], [2, PRESS]] as const) {
    overshoot.forEach((dot) => disc(context, dot, size, color));
  }
  for (const [size, color] of [[5, FLOOR], [3, PRESS]] as const) {
    for (let i = -4; i <= 4; i++) {
      disc(context, [Math.round(at[0]) + i, Math.round(at[1]) + i], size, color);
      disc(context, [Math.round(at[0]) + i, Math.round(at[1]) - i], size, color);
    }
  }
  context.globalAlpha = 1;
}
