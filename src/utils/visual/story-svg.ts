/** Atmospheric interior vignettes — generic marketing placeholders until project photography */

export type StoryScene =
  | 'hero'
  | 'living'
  | 'kitchen'
  | 'wardrobe'
  | 'dining'
  | 'hospitality'
  | 'workspace'
  | 'build'
  | 'design'
  | 'residence';

const ALABASTER = '#f6f7f4';
const PARCHMENT = '#ecedf2';
const IVORY = '#fdfdfc';
const WALL = '#e8ebf2';
const WALL_WARM = '#ebe7e2';
const FLOOR = '#d9d4cc';
const FLOOR_COOL = '#d4d9e4';
const WOOD = '#c8bdb0';
const WOOD_DEEP = '#a69686';
const LIGHT = '#fff8ee';
const GLOW = '#8ea3ff';
const WARM = '#ff5d3b';
const SHADOW = '#14161d';

let uid = 0;
function nextId(): string {
  uid += 1;
  return `st${uid}`;
}

function wrap(width: number, height: number, body: string): string {
  const id = nextId();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" class="diagram-svg diagram-svg--story">
    <defs>
      <linearGradient id="${id}-bg" x1="0" y1="0" x2="0.2" y2="1">
        <stop offset="0%" stop-color="${IVORY}"/>
        <stop offset="55%" stop-color="${ALABASTER}"/>
        <stop offset="100%" stop-color="${PARCHMENT}"/>
      </linearGradient>
      <linearGradient id="${id}-floor" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${FLOOR}" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="${FLOOR_COOL}" stop-opacity="0.35"/>
      </linearGradient>
      <radialGradient id="${id}-sun" cx="0.18" cy="0.22" r="0.72">
        <stop offset="0%" stop-color="${LIGHT}" stop-opacity="0.72"/>
        <stop offset="45%" stop-color="${GLOW}" stop-opacity="0.12"/>
        <stop offset="100%" stop-color="${GLOW}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${id}-wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${WOOD}"/>
        <stop offset="100%" stop-color="${WOOD_DEEP}"/>
      </linearGradient>
      <filter id="${id}-soft" x="-8%" y="-8%" width="116%" height="116%">
        <feGaussianBlur stdDeviation="6" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#${id}-bg)"/>
    ${body.replaceAll('{{id}}', id)}
  </svg>`;
}

interface RoomOpts {
  wall?: string;
  floor?: string;
  lightX?: number;
  lightY?: number;
  lightR?: number;
}

/** Perspective interior — soft masses, natural light, no linework */
function atmosphericRoom(w: number, h: number, opts: RoomOpts, elements: string): string {
  const wallColor = opts.wall ?? WALL;
  const floorColor = opts.floor ?? FLOOR;
  const lx = (opts.lightX ?? 0.14) * w;
  const ly = (opts.lightY ?? 0.16) * h;
  const lr = (opts.lightR ?? 0.55) * Math.max(w, h);
  const horizon = h * 0.58;
  return `
    <rect x="0" y="0" width="${w}" height="${horizon}" fill="${wallColor}"/>
    <polygon points="0,${horizon} ${w},${horizon} ${w},${h} 0,${h}" fill="url(#{{id}}-floor)"/>
    <polygon points="0,${horizon} ${w},${horizon} ${w * 0.92},${h * 0.88} ${w * 0.08},${h * 0.88}" fill="${floorColor}" opacity="0.28"/>
    <circle cx="${lx}" cy="${ly}" r="${lr}" fill="url(#{{id}}-sun)"/>
    <rect x="${w * 0.04}" y="${h * 0.1}" width="${w * 0.22}" height="${h * 0.38}" rx="2" fill="${IVORY}" opacity="0.85"/>
    <rect x="${w * 0.045}" y="${h * 0.105}" width="${w * 0.21}" height="${h * 0.37}" rx="2" fill="${LIGHT}" opacity="0.35"/>
    ${elements}
    <rect x="0" y="${h * 0.92}" width="${w}" height="${h * 0.08}" fill="${SHADOW}" opacity="0.04"/>
  `;
}

function joineryBlock(x: number, y: number, bw: number, bh: number, opacity = 0.82): string {
  return `
    <rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="3" fill="url(#{{id}}-wood)" opacity="${opacity}"/>
    <rect x="${x + bw * 0.06}" y="${y + bh * 0.08}" width="${bw * 0.88}" height="${bh * 0.84}" rx="2" fill="${WOOD}" opacity="0.22"/>
  `;
}

function seatMass(x: number, y: number, sw: number, sh: number): string {
  return `<rect x="${x}" y="${y}" width="${sw}" height="${sh}" rx="8" fill="${PARCHMENT}" opacity="0.75"/>`;
}

function glowAccent(cx: number, cy: number, r: number): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${WARM}" opacity="0.14"/>`;
}

function heroScene(w: number, h: number): string {
  return atmosphericRoom(
    w,
    h,
    { wall: WALL_WARM, lightX: 0.12, lightY: 0.14, lightR: 0.62 },
    `
    ${joineryBlock(w * 0.58, h * 0.14, w * 0.34, h * 0.32)}
    ${seatMass(w * 0.14, h * 0.62, w * 0.42, h * 0.14)}
    ${seatMass(w * 0.28, h * 0.68, w * 0.18, h * 0.06)}
    ${glowAccent(w * 0.78, h * 0.28, w * 0.12)}
  `,
  );
}

function livingScene(w: number, h: number): string {
  return atmosphericRoom(
    w,
    h,
    { wall: WALL_WARM },
    `
    ${joineryBlock(w * 0.62, h * 0.16, w * 0.3, h * 0.28)}
    ${seatMass(w * 0.12, h * 0.6, w * 0.46, h * 0.15)}
    ${seatMass(w * 0.22, h * 0.52, w * 0.12, h * 0.1)}
  `,
  );
}

function kitchenScene(w: number, h: number): string {
  return atmosphericRoom(
    w,
    h,
    { wall: WALL, floor: FLOOR_COOL, lightX: 0.2, lightY: 0.12 },
    `
    ${joineryBlock(w * 0.06, h * 0.12, w * 0.88, h * 0.16, 0.78)}
    ${joineryBlock(w * 0.28, h * 0.42, w * 0.44, h * 0.12, 0.88)}
    ${glowAccent(w * 0.38, h * 0.1, w * 0.06)}
    ${glowAccent(w * 0.5, h * 0.1, w * 0.06)}
    ${glowAccent(w * 0.62, h * 0.1, w * 0.06)}
  `,
  );
}

function hospitalityScene(w: number, h: number): string {
  return atmosphericRoom(
    w,
    h,
    { wall: WALL_WARM, lightX: 0.16, lightY: 0.1, lightR: 0.68 },
    `
    ${joineryBlock(w * 0.08, h * 0.14, w * 0.84, h * 0.14, 0.85)}
    ${joineryBlock(w * 0.1, h * 0.36, w * 0.8, h * 0.1, 0.9)}
    ${glowAccent(w * 0.32, h * 0.08, w * 0.05)}
    ${glowAccent(w * 0.68, h * 0.08, w * 0.05)}
    ${seatMass(w * 0.18, h * 0.58, w * 0.14, h * 0.08)}
    ${seatMass(w * 0.38, h * 0.58, w * 0.14, h * 0.08)}
    ${seatMass(w * 0.58, h * 0.58, w * 0.14, h * 0.08)}
  `,
  );
}

function workspaceScene(w: number, h: number): string {
  return atmosphericRoom(
    w,
    h,
    { wall: WALL, floor: FLOOR_COOL, lightX: 0.72, lightY: 0.14 },
    `
    ${joineryBlock(w * 0.06, h * 0.12, w * 0.36, h * 0.34, 0.8)}
    ${joineryBlock(w * 0.48, h * 0.48, w * 0.42, h * 0.1, 0.75)}
    ${seatMass(w * 0.52, h * 0.6, w * 0.1, h * 0.08)}
    ${seatMass(w * 0.64, h * 0.6, w * 0.1, h * 0.08)}
    ${seatMass(w * 0.76, h * 0.6, w * 0.1, h * 0.08)}
  `,
  );
}

function buildScene(w: number, h: number): string {
  return atmosphericRoom(
    w,
    h,
    { wall: WALL_WARM, lightX: 0.1, lightY: 0.18, lightR: 0.58 },
    `
    ${joineryBlock(w * 0.2, h * 0.38, w * 0.52, h * 0.26, 0.92)}
    ${glowAccent(w * 0.72, h * 0.55, w * 0.08)}
    <rect x="${w * 0.74}" y="${h * 0.52}" width="${w * 0.04}" height="${h * 0.12}" rx="1" fill="${WOOD_DEEP}" opacity="0.45"/>
  `,
  );
}

function designScene(w: number, h: number): string {
  const id = '{{id}}';
  return `
    <rect width="${w}" height="${h}" fill="${PARCHMENT}"/>
    <rect x="${w * 0.08}" y="${h * 0.1}" width="${w * 0.84}" height="${h * 0.8}" rx="2" fill="${IVORY}" opacity="0.9"/>
    <rect x="${w * 0.14}" y="${h * 0.32}" width="${w * 0.32}" height="${h * 0.28}" rx="2" fill="url(#${id}-wood)" opacity="0.75"/>
    <rect x="${w * 0.52}" y="${h * 0.28}" width="${w * 0.28}" height="${h * 0.34}" rx="2" fill="${WALL}" opacity="0.65"/>
    <rect x="${w * 0.52}" y="${h * 0.66}" width="${w * 0.28}" height="${h * 0.06}" rx="1" fill="${FLOOR}" opacity="0.55"/>
    <circle cx="${w * 0.22}" cy="${h * 0.22}" r="${w * 0.14}" fill="${LIGHT}" opacity="0.55"/>
    <circle cx="${w * 0.22}" cy="${h * 0.22}" r="${w * 0.08}" fill="${GLOW}" opacity="0.1"/>
  `;
}

function residenceScene(w: number, h: number): string {
  return livingScene(w, h);
}

function wardrobeScene(w: number, h: number): string {
  return atmosphericRoom(
    w,
    h,
    { wall: WALL_WARM },
    joineryBlock(w * 0.22, h * 0.18, w * 0.56, h * 0.48, 0.88),
  );
}

function diningScene(w: number, h: number): string {
  return atmosphericRoom(
    w,
    h,
    { wall: WALL_WARM, lightX: 0.5, lightY: 0.08 },
    `
    ${glowAccent(w * 0.5, h * 0.12, w * 0.08)}
    ${joineryBlock(w * 0.28, h * 0.48, w * 0.44, h * 0.08, 0.8)}
    ${seatMass(w * 0.22, h * 0.58, w * 0.1, h * 0.07)}
    ${seatMass(w * 0.68, h * 0.58, w * 0.1, h * 0.07)}
  `,
  );
}

export function storySvg(scene: StoryScene, width = 480, height = 600): string {
  const body = (() => {
    switch (scene) {
      case 'hero':
        return heroScene(width, height);
      case 'living':
        return livingScene(width, height);
      case 'kitchen':
        return kitchenScene(width, height);
      case 'wardrobe':
        return wardrobeScene(width, height);
      case 'dining':
        return diningScene(width, height);
      case 'hospitality':
        return hospitalityScene(width, height);
      case 'workspace':
        return workspaceScene(width, height);
      case 'build':
        return buildScene(width, height);
      case 'design':
        return designScene(width, height);
      case 'residence':
        return residenceScene(width, height);
      default:
        return livingScene(width, height);
    }
  })();
  return wrap(width, height, body);
}
