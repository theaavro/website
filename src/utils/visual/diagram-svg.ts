/** Editorial architectural diagram SVG — warm, restrained, premium */

export type GalleryVariant = 'teak' | 'marble' | 'oak' | 'plaster' | 'walnut';

export type DiagramKind =
  | 'hero'
  | 'featured'
  | 'plan'
  | 'elevation'
  | 'section'
  | 'piece'
  | 'process'
  | 'landing'
  | GalleryVariant;

const PAPER = '#f9fafb';
const PARCHMENT = '#eef0f4';
const WASH = '#e6eaf4';
const INK = '#2c303b';
const BRONZE = '#5d6575';
const BRONZE_DEEP = '#3e4452';
const CHAMPAGNE = '#aeb9e6';
// Coral accent — used sparingly for section cuts so they read as the one "live" line
const CLAY = '#ff5d3b';
const STONE = '#898f9c';
const GRID = '#e4e7ee';
// Darker tone reserved for annotation text so labels stay crisp at small sizes
const LABEL = '#565c69';

let uid = 0;

function nextId(): string {
  uid += 1;
  return `dg${uid}`;
}

function defs(id: string): string {
  return `<defs>
    <linearGradient id="${id}-paper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${PAPER}"/>
      <stop offset="100%" stop-color="${PARCHMENT}"/>
    </linearGradient>
    <pattern id="${id}-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="${GRID}" stroke-width="0.5" opacity="0.65"/>
    </pattern>
    <pattern id="${id}-grain" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="10" stroke="${CHAMPAGNE}" stroke-width="0.65" opacity="0.55"/>
    </pattern>
    <pattern id="${id}-vein" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 0 24 Q 24 18 48 26" fill="none" stroke="${CHAMPAGNE}" stroke-width="0.7" opacity="0.45"/>
    </pattern>
    <pattern id="${id}-flute" width="14" height="14" patternUnits="userSpaceOnUse">
      <ellipse cx="7" cy="7" rx="2.5" ry="7" fill="none" stroke="${CHAMPAGNE}" stroke-width="0.6" opacity="0.5"/>
    </pattern>
    <pattern id="${id}-plaster" width="16" height="16" patternUnits="userSpaceOnUse">
      <circle cx="8" cy="8" r="0.8" fill="${STONE}" opacity="0.28"/>
    </pattern>
    <pattern id="${id}-walnut" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="${BRONZE}" stroke-width="0.55" opacity="0.35"/>
    </pattern>
    <pattern id="${id}-struct" width="60" height="60" patternUnits="userSpaceOnUse">
      <circle cx="30" cy="30" r="2.5" fill="none" stroke="${STONE}" stroke-width="0.5" opacity="0.35"/>
    </pattern>
  </defs>`;
}

function paperBg(id: string, width: number, height: number): string {
  return `<rect width="${width}" height="${height}" fill="url(#${id}-paper)"/>
    <rect width="${width}" height="${height}" fill="url(#${id}-grid)" opacity="0.55"/>`;
}

function insetFrame(x: number, y: number, w: number, h: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${CHAMPAGNE}" stroke-width="0.75" opacity="0.85"/>`;
}

function room(
  x: number,
  y: number,
  w: number,
  h: number,
  opts: { fill?: string; fillUrl?: string; sw?: number } = {}
): string {
  const { fill = 'none', fillUrl, sw = 0.9 } = opts;
  const fillAttr = fillUrl ? `url(#${fillUrl})` : fill;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fillAttr}" stroke="${INK}" stroke-width="${sw}" opacity="0.92"/>`;
}

function path(
  d: string,
  opts: { sw?: number; dash?: string; color?: string; opacity?: number } = {}
): string {
  const { sw = 0.85, dash, color = INK, opacity = 0.9 } = opts;
  const dashAttr = dash ? ` stroke-dasharray="${dash}"` : '';
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"${dashAttr}/>`;
}

function softArrow(x1: number, y1: number, x2: number, y2: number, color = BRONZE): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - 10;
  const d = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
  const angle = Math.atan2(y2 - my, x2 - mx);
  const head = 6;
  return `${path(d, { color, sw: 0.7, opacity: 0.75 })}
    <line x1="${x2}" y1="${y2}" x2="${x2 + Math.cos(angle + 2.6) * head}" y2="${y2 + Math.sin(angle + 2.6) * head}" stroke="${color}" stroke-width="0.7" opacity="0.75"/>
    <line x1="${x2}" y1="${y2}" x2="${x2 + Math.cos(angle - 2.6) * head}" y2="${y2 + Math.sin(angle - 2.6) * head}" stroke="${color}" stroke-width="0.7" opacity="0.75"/>`;
}

function dimLine(
  x1: number, y1: number,
  x2: number, y2: number,
  label: string,
  offset = -12
): string {
  const isH = Math.abs(y2 - y1) < Math.abs(x2 - x1);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const lx = isH ? mx : mx + offset - 4;
  const ly = isH ? my + offset : my + 4;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${STONE}" stroke-width="0.6" opacity="0.7"/>
    <line x1="${x1 - (isH ? 0 : 3)}" y1="${y1 - (isH ? 3 : 0)}" x2="${x1 + (isH ? 0 : 3)}" y2="${y1 + (isH ? 3 : 0)}" stroke="${STONE}" stroke-width="0.6" opacity="0.7"/>
    <line x1="${x2 - (isH ? 0 : 3)}" y1="${y2 - (isH ? 3 : 0)}" x2="${x2 + (isH ? 0 : 3)}" y2="${y2 + (isH ? 3 : 0)}" stroke="${STONE}" stroke-width="0.6" opacity="0.7"/>
    <text x="${lx}" y="${ly}" font-family="'DM Sans', system-ui, sans-serif" font-size="10" fill="${LABEL}" letter-spacing="0.05em" text-anchor="middle">${label}</text>`;
}

function leader(x1: number, y1: number, x2: number, y2: number, text: string): string {
  const endX = x2 + (x2 > x1 ? 24 : -24);
  return `<circle cx="${x1}" cy="${y1}" r="1.6" fill="${BRONZE}" opacity="0.8"/>
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${BRONZE}" stroke-width="0.6" opacity="0.7"/>
    <line x1="${x2}" y1="${y2}" x2="${endX}" y2="${y2}" stroke="${BRONZE}" stroke-width="0.6" opacity="0.7"/>
    <text x="${endX + (x2 > x1 ? 4 : -4)}" y="${y2 + 4}" font-family="'DM Sans', system-ui, sans-serif" font-size="10" fill="${LABEL}" letter-spacing="0.07em" text-anchor="${x2 > x1 ? 'start' : 'end'}">${text.toUpperCase()}</text>`;
}

function overline(x: number, y: number, text: string): string {
  return `<text x="${x}" y="${y}" font-family="'DM Sans', system-ui, sans-serif" font-size="11" fill="${BRONZE}" letter-spacing="0.14em">${text.toUpperCase()}</text>`;
}

function caption(x: number, y: number, text: string, anchor = 'start'): string {
  return `<text x="${x}" y="${y}" font-family="'DM Sans', system-ui, sans-serif" font-size="9.5" fill="${LABEL}" letter-spacing="0.07em" text-anchor="${anchor}" opacity="0.9">${text.toUpperCase()}</text>`;
}

function serifLabel(x: number, y: number, text: string, size = 20): string {
  return `<text x="${x}" y="${y}" font-family="'Cormorant Garamond', Georgia, serif" font-size="${size}" fill="${INK}" font-weight="400">${text}</text>`;
}

/* ── Furniture primitives ─────────────────────────────────────────────────
   Bronze line drawings of furnishings and built-in joinery. Walls stay sharp
   ink; furniture reads as a softer, warmer second layer — the studio's craft. */
// Cool tint that lets a piece of furniture read as a solid object at small sizes
const FURN_FILL = '#d7dcea';

function furnRect(
  x: number,
  y: number,
  w: number,
  h: number,
  opts: {
    sw?: number;
    opacity?: number;
    fill?: string;
    fillOpacity?: number;
    rx?: number;
    color?: string;
  } = {}
): string {
  const { sw = 1.05, opacity = 0.9, fill = 'none', fillOpacity, rx = 1.5, color = BRONZE } = opts;
  const fo = fillOpacity != null ? ` fill-opacity="${fillOpacity}"` : '';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${fo} stroke="${color}" stroke-width="${sw}" opacity="${opacity}"/>`;
}

/** Filled furniture object (sofa, bed, table, chair) — reads clearly when small. */
function furnSolid(
  x: number,
  y: number,
  w: number,
  h: number,
  opts: { rx?: number; sw?: number } = {}
): string {
  const { rx = 2, sw = 1.2 } = opts;
  return furnRect(x, y, w, h, {
    rx,
    sw,
    fill: FURN_FILL,
    fillOpacity: 0.7,
    opacity: 1,
    color: BRONZE_DEEP,
  });
}

function fLine(x1: number, y1: number, x2: number, y2: number, opacity = 0.6, sw = 0.6): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${BRONZE}" stroke-width="${sw}" opacity="${opacity}"/>`;
}

function fCircle(cx: number, cy: number, r: number, opacity = 0.7, sw = 0.8): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${BRONZE}" stroke-width="${sw}" opacity="${opacity}"/>`;
}

function chair(cx: number, cy: number, s = 20): string {
  return furnSolid(cx - s / 2, cy - s / 2, s, s, { rx: 3 });
}

/** Table / floor lamp — ring with a centre point. */
function lamp(cx: number, cy: number, r = 5): string {
  return `${fCircle(cx, cy, r, 0.85, 0.8)}<circle cx="${cx}" cy="${cy}" r="1.4" fill="${BRONZE}" opacity="0.75"/>`;
}

/** Rug / zone — dashed champagne rectangle beneath a furniture group. */
function rug(x: number, y: number, w: number, h: number): string {
  return path(`M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`, {
    color: CHAMPAGNE,
    sw: 0.5,
    opacity: 0.5,
    dash: '4 5',
  });
}

/** Sofa: filled body with seat cushions + back rail. Back along the top edge. */
function sofa(x: number, y: number, w: number, h: number, seats = 3): string {
  const back = 0.34 * h;
  const out = furnSolid(x, y, w, h, { rx: 4 });
  let parts = fLine(x, y + back, x + w, y + back, 0.7, 0.75); // back rail
  const seatW = w / seats;
  for (let i = 1; i < seats; i += 1) {
    parts += fLine(x + seatW * i, y + back, x + seatW * i, y + h, 0.6, 0.7);
  }
  return out + parts;
}

/** Bed: filled body, two pillows along the head edge, and a turned-down line. */
function bed(x: number, y: number, w: number, h: number): string {
  const frame = furnSolid(x, y, w, h, { rx: 3 });
  const pillowH = h * 0.18;
  const pillowW = w * 0.4;
  const gap = w * 0.05;
  const p1 = furnRect(x + gap, y + pillowH * 0.5, pillowW, pillowH, { rx: 3, opacity: 0.8, sw: 0.8 });
  const p2 = furnRect(x + w - gap - pillowW, y + pillowH * 0.5, pillowW, pillowH, {
    rx: 3,
    opacity: 0.8,
    sw: 0.8,
  });
  const duvet = fLine(x, y + h * 0.38, x + w, y + h * 0.38, 0.6, 0.75);
  return frame + p1 + p2 + duvet;
}

/** Dining set: filled table with chairs above and below. */
function diningSet(tx: number, ty: number, tw: number, th: number, perSide = 3): string {
  const table = furnSolid(tx, ty, tw, th, { rx: 3 });
  let chairs = '';
  const step = tw / perSide;
  for (let i = 0; i < perSide; i += 1) {
    const cx = tx + step * (i + 0.5);
    chairs += chair(cx, ty - 14, 20);
    chairs += chair(cx, ty + th + 14, 20);
  }
  return table + chairs;
}

/** Built-in shelving / wardrobe run with shelf or door divisions. */
function joinery(
  x: number,
  y: number,
  w: number,
  h: number,
  divs = 4,
  axis: 'h' | 'v' = 'h'
): string {
  const box = furnRect(x, y, w, h, { rx: 0, opacity: 0.85 });
  let lines = '';
  for (let i = 1; i < divs; i += 1) {
    if (axis === 'h') {
      lines += fLine(x, y + (h / divs) * i, x + w, y + (h / divs) * i, 0.5);
    } else {
      lines += fLine(x + (w / divs) * i, y, x + (w / divs) * i, y + h, 0.5);
    }
  }
  return box + lines;
}

function northArrow(cx: number, cy: number, size = 26): string {
  const tip = cy - size / 2;
  const base = cy + size / 4;
  return `<polygon points="${cx},${tip} ${cx - 4},${base} ${cx},${base - 4} ${cx + 4},${base}" fill="${CHAMPAGNE}" stroke="${INK}" stroke-width="0.5" opacity="0.8"/>
    <line x1="${cx}" y1="${base}" x2="${cx}" y2="${cy + size / 2}" stroke="${INK}" stroke-width="0.7" opacity="0.7"/>
    <text x="${cx}" y="${cy + size / 2 + 13}" font-family="'DM Sans', system-ui, sans-serif" font-size="10" fill="${LABEL}" letter-spacing="0.12em" text-anchor="middle">N</text>`;
}

function wrapSvg(width: number, height: number, body: string, pad = 72): string {
  const id = nextId();
  // No explicit width/height attrs — CSS controls rendered size; viewBox defines coordinate space
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" class="diagram-svg diagram-svg--editorial">
    ${defs(id)}
    ${paperBg(id, width, height)}
    ${insetFrame(pad, pad, width - pad * 2, height - pad * 2)}
    ${body.replaceAll('{{id}}', id)}
  </svg>`;
}

/* ─────────────────────────────────────────────────────────────────────────
   HERO — annotated apartment floor plan, portrait
   ───────────────────────────────────────────────────────────────────────── */
export function heroDiagramSvg(width = 720, height = 900): string {
  // Furnished apartment plan tuned for hero display size. The plan fills the
  // frame (small padding), labels are uniform, furniture reads as solid objects,
  // and only annotations that survive at small sizes are kept.
  const PAD = 50;
  const W = 1.7; // room wall weight
  // Footprint: x 96–624 (528 wide, two 264 columns), y 132–792 (660 tall)
  const body = `
    <!-- Living (warm grain fill — the focal room) -->
    ${room(96, 132, 264, 296, { fill: WASH, fillUrl: '{{id}}-grain', sw: W })}
    <!-- Master bedroom -->
    ${room(96, 428, 264, 210, { sw: W })}
    <!-- Bath -->
    ${room(96, 638, 132, 154, { fill: PARCHMENT, sw: W })}
    <!-- Dressing -->
    ${room(228, 638, 132, 154, { sw: W })}

    <!-- Dining -->
    ${room(360, 132, 264, 176, { sw: W })}
    <!-- Kitchen -->
    ${room(360, 308, 264, 180, { fill: PARCHMENT, sw: W })}
    <!-- Study -->
    ${room(360, 488, 264, 304, { sw: W })}

    <!-- Terrace (dashed = exterior) -->
    ${path('M 624 132 L 660 132 L 660 488 L 624 488', { dash: '7 5', color: BRONZE, sw: 1, opacity: 0.7 })}
    ${caption(632, 314, 'Terrace', 'start')}

    <!-- LIVING — rug, sofa + lamps, coffee table, armchair, media wall -->
    ${rug(112, 196, 232, 156)}
    ${joinery(150, 150, 120, 16, 4, 'v')}
    ${sofa(120, 360, 200, 40, 3)}
    ${lamp(112, 370)}
    ${lamp(328, 370)}
    ${furnSolid(168, 300, 112, 34, { rx: 4 })}
    ${furnSolid(296, 214, 50, 56, { rx: 6 })}

    <!-- MASTER — bed, nightstands + lamps, fitted wardrobe -->
    ${bed(150, 470, 132, 116)}
    ${furnRect(128, 470, 18, 30, { rx: 1, opacity: 0.85 })}
    ${furnRect(286, 470, 18, 30, { rx: 1, opacity: 0.85 })}
    ${lamp(137, 484)}
    ${lamp(295, 484)}
    ${joinery(150, 602, 150, 18, 5, 'v')}

    <!-- BATH — basin, tub, WC -->
    ${furnRect(108, 676, 36, 20, { rx: 2, opacity: 0.85 })}
    ${fCircle(126, 686, 5, 0.7)}
    ${furnSolid(108, 706, 84, 40, { rx: 9 })}
    ${furnRect(178, 704, 28, 34, { rx: 6, opacity: 0.85 })}

    <!-- DRESS — wardrobe runs + island bench -->
    ${joinery(236, 672, 112, 16, 4, 'v')}
    ${joinery(236, 752, 112, 16, 4, 'v')}
    ${furnSolid(272, 706, 44, 22, { rx: 3 })}

    <!-- DINING — table with six chairs -->
    ${diningSet(452, 196, 120, 60, 3)}

    <!-- KITCHEN — perimeter counter, island, sink + hob -->
    ${joinery(366, 318, 248, 20, 6, 'v')}
    ${joinery(596, 318, 20, 150, 5, 'h')}
    ${furnSolid(428, 400, 124, 44, { rx: 4 })}
    ${fCircle(448, 422, 5, 0.7)}
    ${fCircle(466, 422, 5, 0.7)}
    ${fCircle(484, 422, 5, 0.7)}
    ${fCircle(502, 422, 5, 0.7)}

    <!-- STUDY — desk + chair, built-in library wall, reading chair -->
    ${furnSolid(394, 560, 162, 46, { rx: 4 })}
    ${chair(476, 628, 22)}
    ${joinery(596, 520, 20, 200, 7, 'h')}
    ${furnSolid(392, 690, 50, 52, { rx: 7 })}
    ${furnSolid(456, 700, 28, 28, { rx: 4 })}

    <!-- Room labels (uniform size, top-left inset) -->
    ${serifLabel(112, 168, 'Living', 25)}
    ${serifLabel(112, 464, 'Master', 25)}
    ${serifLabel(376, 168, 'Dining', 25)}
    ${serifLabel(376, 344, 'Kitchen', 25)}
    ${serifLabel(376, 524, 'Study', 25)}
    ${caption(112, 666, 'Bath', 'start')}
    ${caption(244, 666, 'Dress', 'start')}

    <!-- Section cut A–A (clay accent) -->
    ${path('M 70 560 L 650 560', { color: CLAY, dash: '11 6', sw: 1.1, opacity: 0.85 })}
    <text x="72" y="554" font-family="'DM Sans', system-ui, sans-serif" font-size="14" fill="${CLAY}" letter-spacing="0.1em">A</text>
    <text x="636" y="554" font-family="'DM Sans', system-ui, sans-serif" font-size="14" fill="${CLAY}" letter-spacing="0.1em">A</text>

    <!-- North arrow -->
    ${northArrow(612, 822, 30)}

    <!-- Title -->
    ${overline(96, 110, 'Spatial study — residence')}
    ${path('M 96 120 L 580 120', { color: CHAMPAGNE, sw: 0.7, opacity: 0.7 })}
    ${caption(96, 826, 'Floor plan — residence', 'start')}
  `;
  return wrapSvg(width, height, body, PAD);
}

/* ─────────────────────────────────────────────────────────────────────────
   FEATURED — elevation study with proportional analysis
   ───────────────────────────────────────────────────────────────────────── */
export function featuredDiagramSvg(width = 800, height = 533): string {
  const body = `
    <!-- Ground line -->
    ${path('M 88 440 L 712 440', { color: INK, sw: 1.1 })}

    <!-- Main facade envelope: two-storey residence -->
    ${room(140, 200, 520, 240, { fill: WASH })}

    <!-- Ground floor material zone (stone plinth) -->
    ${room(140, 350, 520, 90, { fill: PARCHMENT, fillUrl: '{{id}}-grain', sw: 0.6 })}

    <!-- Window openings (ground floor) — 3 windows -->
    ${room(190, 228, 80, 108, { fill: PAPER })}
    ${room(360, 228, 80, 108, { fill: PAPER })}
    ${room(530, 228, 80, 108, { fill: PAPER })}

    <!-- Window frame details -->
    ${path('M 230 228 L 230 336', { color: CHAMPAGNE, sw: 0.55, opacity: 0.6 })}
    ${path('M 400 228 L 400 336', { color: CHAMPAGNE, sw: 0.55, opacity: 0.6 })}
    ${path('M 570 228 L 570 336', { color: CHAMPAGNE, sw: 0.55, opacity: 0.6 })}

    <!-- First floor (shallower windows) -->
    ${room(200, 215, 60, 40, { fill: PAPER })}
    ${room(370, 215, 60, 40, { fill: PAPER })}
    ${room(540, 215, 60, 40, { fill: PAPER })}

    <!-- Entry door (centered, taller) -->
    ${room(363, 336, 74, 104, { fill: PAPER })}
    ${path('M 400 336 L 400 440', { color: INK, sw: 0.45, dash: '3 4', opacity: 0.4 })}

    <!-- Cornice line -->
    ${path('M 128 200 L 672 200', { color: INK, sw: 0.8 })}
    ${path('M 128 210 L 672 210', { color: CHAMPAGNE, sw: 0.35, opacity: 0.5 })}

    <!-- Proportional analysis: golden section overlay -->
    ${path('M 400 200 L 400 440', { color: BRONZE, sw: 0.4, dash: '5 6', opacity: 0.35 })}
    ${path('M 140 282 L 660 282', { color: BRONZE, sw: 0.4, dash: '5 6', opacity: 0.35 })}

    <!-- Dimension: facade width -->
    ${dimLine(140, 470, 660, 470, '22.4 m')}

    <!-- Dimension: storey height -->
    ${dimLine(96, 200, 96, 350, '6.2 m', 14)}

    <!-- Material leaders -->
    ${leader(190, 380, 130, 400, 'Sandstone plinth')}
    ${leader(250, 250, 660, 220, 'Render / lime wash')}
    ${leader(190, 336, 190, 470, 'Bronze casement')}

    <!-- Title -->
    ${overline(88, 96, 'West elevation')}
    ${path('M 88 104 L 670 104', { color: CHAMPAGNE, sw: 0.4, opacity: 0.6 })}
  `;
  return wrapSvg(width, height, body);
}

/* ─────────────────────────────────────────────────────────────────────────
   PLAN — complex annotated residence plan, landscape
   ───────────────────────────────────────────────────────────────────────── */
export function planDiagramSvg(width = 1200, height = 800): string {
  const body = `
    <!-- Structural grid -->
    <rect x="88" y="88" width="1024" height="624" fill="url(#{{id}}-struct)" opacity="0.35"/>

    <!-- Wing A: living zone (left) -->
    ${room(88, 150, 340, 280, { fill: WASH, fillUrl: '{{id}}-grain' })}
    ${serifLabel(218, 300, 'Living', 19)}

    <!-- Kitchen -->
    ${room(88, 450, 200, 210)}
    ${serifLabel(152, 565, 'Kitchen', 17)}

    <!-- Dining -->
    ${room(288, 450, 140, 210)}
    ${serifLabel(326, 565, 'Dining', 15)}

    <!-- Wing B: private zone (right) -->
    ${room(460, 150, 280, 220)}
    ${serifLabel(558, 272, 'Master', 19)}

    <!-- Master bath -->
    ${room(460, 390, 140, 150, { fill: PARCHMENT })}
    ${serifLabel(498, 478, 'Bath', 16)}

    <!-- Dressing -->
    ${room(620, 390, 120, 150)}
    ${serifLabel(650, 478, 'Dress', 14)}

    <!-- Study / library -->
    ${room(780, 150, 260, 220)}
    ${serifLabel(870, 272, 'Study', 19)}

    <!-- Guest room -->
    ${room(780, 390, 260, 150)}
    ${serifLabel(870, 478, 'Guest', 17)}

    <!-- Entry hall -->
    ${room(460, 560, 580, 100)}
    ${serifLabel(688, 618, 'Entry', 17)}

    <!-- Terrace (dashed) -->
    ${path('M 88 100 L 88 150', { color: CHAMPAGNE, sw: 0.6, opacity: 0.5 })}
    ${path('M 88 700 L 700 700 L 700 660 L 88 660 L 88 700', { dash: '8 5', color: CHAMPAGNE, sw: 0.65 })}
    ${caption(360, 690, 'Terrace / loggia')}

    <!-- LIVING — sofa, coffee table, armchairs, media wall, rug -->
    ${rug(108, 232, 302, 182)}
    ${sofa(120, 330, 190, 46, 3)}
    ${lamp(114, 338)}
    ${lamp(316, 338)}
    ${furnSolid(178, 262, 96, 36, { rx: 3 })}
    ${furnSolid(346, 250, 50, 56, { rx: 6 })}
    ${furnSolid(346, 322, 50, 56, { rx: 6 })}
    ${joinery(150, 166, 170, 18, 4, 'v')}

    <!-- KITCHEN — counter run, island, sink + hob -->
    ${joinery(96, 458, 184, 22, 5, 'v')}
    ${joinery(96, 480, 22, 156, 5, 'h')}
    ${furnSolid(150, 556, 96, 44, { rx: 3 })}
    ${fCircle(170, 578, 7, 0.7)}
    ${fCircle(192, 578, 7, 0.7)}
    ${fCircle(214, 578, 7, 0.7)}
    ${dimLine(150, 616, 246, 616, '2.4 m island')}

    <!-- DINING — table with chairs -->
    ${furnSolid(330, 506, 60, 110, { rx: 3 })}
    ${chair(316, 532, 22)}
    ${chair(316, 588, 22)}
    ${chair(404, 532, 22)}
    ${chair(404, 588, 22)}
    ${chair(360, 494, 22)}
    ${chair(360, 626, 22)}

    <!-- MASTER — bed, nightstands, bench, fitted wardrobe -->
    ${bed(540, 172, 156, 118)}
    ${furnRect(518, 172, 18, 30, { rx: 1, opacity: 0.8 })}
    ${furnRect(700, 172, 18, 30, { rx: 1, opacity: 0.8 })}
    ${lamp(527, 186)}
    ${lamp(709, 186)}
    ${furnSolid(556, 304, 122, 22, { rx: 4 })}
    ${joinery(470, 158, 16, 200, 6, 'h')}

    <!-- MASTER BATH — vanity, tub, WC -->
    ${joinery(468, 398, 124, 16, 3, 'v')}
    ${furnSolid(468, 470, 90, 40, { rx: 8 })}
    ${furnRect(566, 470, 24, 30, { rx: 5, opacity: 0.85 })}

    <!-- DRESSING — wardrobe runs + island -->
    ${joinery(628, 398, 104, 16, 4, 'v')}
    ${joinery(628, 516, 104, 16, 4, 'v')}
    ${furnSolid(660, 452, 40, 26, { rx: 3 })}

    <!-- STUDY — desk, chair, library wall, reading chair -->
    ${furnSolid(820, 180, 180, 50, { rx: 3 })}
    ${chair(910, 256, 24)}
    ${joinery(1018, 158, 18, 200, 7, 'h')}
    ${furnSolid(806, 300, 50, 54, { rx: 7 })}

    <!-- GUEST — bed + nightstand -->
    ${bed(820, 410, 150, 110)}
    ${furnRect(976, 410, 18, 28, { rx: 1, opacity: 0.8 })}

    <!-- ENTRY — console + bench + runner -->
    ${path('M 470 590 L 1030 590 L 1030 632 L 470 632 Z', { color: CHAMPAGNE, sw: 0.45, opacity: 0.4, dash: '5 6' })}
    ${joinery(490, 572, 140, 14, 4, 'v')}
    ${furnSolid(720, 596, 90, 22, { rx: 3 })}

    <!-- Circulation axes -->
    ${path('M 430 390 L 430 660', { color: BRONZE, dash: '6 8', sw: 0.5, opacity: 0.45 })}
    ${path('M 88 430 L 460 430', { color: BRONZE, dash: '6 8', sw: 0.5, opacity: 0.45 })}

    <!-- North light arrows -->
    ${softArrow(238, 100, 238, 148)}
    ${softArrow(600, 100, 600, 148)}
    ${softArrow(910, 100, 910, 148)}
    ${caption(210, 92, 'North light', 'middle')}

    <!-- Dimension: total width -->
    ${dimLine(88, 730, 1040, 730, '38.2 m total')}

    <!-- Section cut B–B (clay accent) -->
    ${path('M 72 430 L 1128 430', { color: CLAY, dash: '10 6', sw: 0.7, opacity: 0.7 })}
    <text x="76" y="425" font-family="'DM Sans', system-ui, sans-serif" font-size="10" fill="${CLAY}" letter-spacing="0.1em" opacity="0.8">B</text>
    <text x="1110" y="425" font-family="'DM Sans', system-ui, sans-serif" font-size="10" fill="${CLAY}" letter-spacing="0.1em" opacity="0.8">B</text>

    <!-- Structural column indicators -->
    <circle cx="88" cy="150" r="4" fill="${PARCHMENT}" stroke="${STONE}" stroke-width="0.5" opacity="0.5"/>
    <circle cx="428" cy="150" r="4" fill="${PARCHMENT}" stroke="${STONE}" stroke-width="0.5" opacity="0.5"/>
    <circle cx="460" cy="150" r="4" fill="${PARCHMENT}" stroke="${STONE}" stroke-width="0.5" opacity="0.5"/>
    <circle cx="780" cy="150" r="4" fill="${PARCHMENT}" stroke="${STONE}" stroke-width="0.5" opacity="0.5"/>
    <circle cx="1040" cy="150" r="4" fill="${PARCHMENT}" stroke="${STONE}" stroke-width="0.5" opacity="0.5"/>
    <circle cx="88" cy="450" r="4" fill="${PARCHMENT}" stroke="${STONE}" stroke-width="0.5" opacity="0.5"/>
    <circle cx="428" cy="450" r="4" fill="${PARCHMENT}" stroke="${STONE}" stroke-width="0.5" opacity="0.5"/>
    <circle cx="1040" cy="450" r="4" fill="${PARCHMENT}" stroke="${STONE}" stroke-width="0.5" opacity="0.5"/>

    <!-- Title -->
    ${overline(88, 96, 'Residence plan')}
    ${path('M 88 104 L 1000 104', { color: CHAMPAGNE, sw: 0.4, opacity: 0.6 })}
  `;
  return wrapSvg(width, height, body);
}

/* ─────────────────────────────────────────────────────────────────────────
   ELEVATION — detailed two-storey facade, landscape
   ───────────────────────────────────────────────────────────────────────── */
export function elevationDiagramSvg(width = 1200, height = 800): string {
  const body = `
    <!-- Ground line -->
    ${path('M 72 620 L 1128 620', { color: INK, sw: 1.1 })}

    <!-- Sky zone hint -->
    ${path('M 88 160 L 1112 160', { color: CHAMPAGNE, sw: 0.35, opacity: 0.4, dash: '40 8' })}

    <!-- Main building volume: two storeys -->
    ${room(140, 180, 860, 440, { fill: WASH })}

    <!-- Ground floor material band (stone) -->
    ${room(140, 430, 860, 190, { fill: PARCHMENT, fillUrl: '{{id}}-grain', sw: 0.65 })}

    <!-- Ground floor windows (4 tall windows) -->
    ${room(180, 460, 100, 130, { fill: PAPER, sw: 0.7 })}
    ${room(360, 460, 100, 130, { fill: PAPER, sw: 0.7 })}
    ${room(680, 460, 100, 130, { fill: PAPER, sw: 0.7 })}
    ${room(860, 460, 100, 130, { fill: PAPER, sw: 0.7 })}

    <!-- Window vertical mullions -->
    ${path('M 230 460 L 230 590', { color: CHAMPAGNE, sw: 0.5, opacity: 0.55 })}
    ${path('M 410 460 L 410 590', { color: CHAMPAGNE, sw: 0.5, opacity: 0.55 })}
    ${path('M 730 460 L 730 590', { color: CHAMPAGNE, sw: 0.5, opacity: 0.55 })}
    ${path('M 910 460 L 910 590', { color: CHAMPAGNE, sw: 0.5, opacity: 0.55 })}

    <!-- Entry door (double, centered) -->
    ${room(530, 460, 80, 160, { fill: PAPER })}
    ${path('M 570 460 L 570 620', { color: INK, sw: 0.4, dash: '3 4', opacity: 0.35 })}

    <!-- Upper floor: horizontal ribbon windows -->
    ${room(180, 220, 280, 60, { fill: PAPER, sw: 0.6 })}
    ${room(680, 220, 280, 60, { fill: PAPER, sw: 0.6 })}
    <!-- Window transoms -->
    ${path('M 340 220 L 340 280', { color: CHAMPAGNE, sw: 0.45, opacity: 0.5 })}
    ${path('M 840 220 L 840 280', { color: CHAMPAGNE, sw: 0.45, opacity: 0.5 })}

    <!-- Cornice / floor band -->
    ${path('M 132 430 L 1008 430', { color: INK, sw: 1 })}
    ${path('M 132 440 L 1008 440', { color: CHAMPAGNE, sw: 0.35, opacity: 0.55 })}

    <!-- Parapet / roof edge -->
    ${path('M 132 180 L 1008 180', { color: INK, sw: 0.9 })}
    ${room(132, 160, 876, 20, { fill: PARCHMENT, sw: 0.5 })}

    <!-- Proportional overlay (golden section) -->
    ${path('M 570 180 L 570 620', { color: BRONZE, sw: 0.35, dash: '6 7', opacity: 0.3 })}
    ${path('M 140 372 L 1000 372', { color: BRONZE, sw: 0.35, dash: '6 7', opacity: 0.3 })}

    <!-- Dimension: storey heights -->
    ${dimLine(96, 180, 96, 430, '8.2 m', 18)}
    ${dimLine(96, 430, 96, 620, '4.8 m', 18)}

    <!-- Dimension: facade width -->
    ${dimLine(140, 660, 1000, 660, '35.4 m')}

    <!-- Material leaders -->
    ${leader(300, 510, 130, 480, 'Sandstone')}
    ${leader(700, 250, 1060, 240, 'Lime render')}
    ${leader(530, 530, 530, 660, 'Bronze frame')}

    <!-- Title -->
    ${overline(88, 96, 'South elevation')}
    ${path('M 88 104 L 1000 104', { color: CHAMPAGNE, sw: 0.4, opacity: 0.6 })}
  `;
  return wrapSvg(width, height, body);
}

/* ─────────────────────────────────────────────────────────────────────────
   SECTION — detailed building section with material callouts
   ───────────────────────────────────────────────────────────────────────── */
export function sectionDiagramSvg(width = 1200, height = 800): string {
  const body = `
    <!-- Structural slab (hatched) -->
    ${room(160, 610, 820, 48, { fill: WASH, fillUrl: '{{id}}-grain', sw: 1.2 })}

    <!-- Raised floor screed layer -->
    ${room(160, 582, 820, 28, { fill: PARCHMENT, sw: 0.5 })}

    <!-- Main room space -->
    ${path('M 160 196 L 980 196', { color: INK, sw: 1.0 })}
    ${path('M 160 582 L 980 582', { color: INK, sw: 0.7 })}
    ${path('M 160 196 L 160 582', { color: INK, sw: 1.0 })}
    ${path('M 980 196 L 980 582', { color: INK, sw: 1.0 })}

    <!-- Left wall block -->
    ${room(132, 196, 28, 386, { fill: WASH })}

    <!-- Right wall block -->
    ${room(980, 196, 28, 386, { fill: WASH })}

    <!-- Suspended ceiling void -->
    ${room(160, 148, 820, 48, { fill: PARCHMENT, sw: 0.5 })}
    ${path('M 160 148 L 980 148', { color: STONE, sw: 0.55, opacity: 0.6, dash: '6 5' })}

    <!-- Ceiling coffer detail (center) -->
    ${room(380, 148, 300, 80, { fill: PARCHMENT, sw: 0.65 })}
    ${path('M 400 148 L 400 228', { color: INK, sw: 0.4, dash: '3 4', opacity: 0.4 })}
    ${path('M 660 148 L 660 228', { color: INK, sw: 0.4, dash: '3 4', opacity: 0.4 })}
    ${path('M 380 196 L 680 196', { color: CHAMPAGNE, sw: 0.5, opacity: 0.5 })}

    <!-- Window opening (left wall gap y: 288–488) -->
    <!-- Left wall top segment already drawn; add window recess frame -->
    ${path('M 132 288 L 132 488', { color: CHAMPAGNE, sw: 1.4, opacity: 0.9 })}
    ${path('M 132 288 L 160 288', { color: CHAMPAGNE, sw: 1.2 })}
    ${path('M 132 488 L 160 488', { color: CHAMPAGNE, sw: 1.2 })}
    <!-- Window glass plane -->
    ${path('M 148 288 L 148 488', { color: INK, sw: 0.4, dash: '3 5', opacity: 0.3 })}

    <!-- Built-in joinery at right wall -->
    ${room(940, 246, 40, 336, { fill: WASH, fillUrl: '{{id}}-walnut', sw: 0.7 })}
    ${path('M 940 316 L 980 316', { color: INK, sw: 0.4, opacity: 0.45 })}
    ${path('M 940 386 L 980 386', { color: INK, sw: 0.4, opacity: 0.45 })}
    ${path('M 940 456 L 980 456', { color: INK, sw: 0.4, opacity: 0.45 })}
    ${path('M 940 526 L 980 526', { color: INK, sw: 0.4, opacity: 0.45 })}

    <!-- Skirting detail -->
    ${path('M 160 572 L 940 572', { color: INK, sw: 0.6, opacity: 0.7 })}

    <!-- Ceiling height dimension -->
    ${dimLine(96, 196, 96, 582, '3.8 m', 20)}

    <!-- Floor build-up dimension -->
    ${dimLine(1052, 582, 1052, 658, '76 mm', -20)}

    <!-- Room label -->
    ${serifLabel(510, 410, 'Living', 28)}

    <!-- Material leaders -->
    ${leader(200, 420, 88, 380, 'Lime plaster')}
    ${leader(530, 148, 530, 80, 'Cofferred plaster')}
    ${leader(960, 386, 1080, 340, 'Teak millwork')}
    ${leader(400, 610, 260, 710, 'Antique limestone')}
    ${leader(148, 350, 60, 310, 'Bronze casement')}
    ${leader(270, 640, 270, 720, 'Screed + insulation')}

    <!-- Scale bar bottom right -->
    ${path('M 880 740 L 1000 740', { color: INK, sw: 0.65 })}
    ${path('M 880 735 L 880 745', { color: INK, sw: 0.65 })}
    ${path('M 940 736 L 940 743', { color: INK, sw: 0.5 })}
    ${path('M 1000 735 L 1000 745', { color: INK, sw: 0.65 })}
    ${caption(940, 756, '5.0 m', 'middle')}

    <!-- Title -->
    ${overline(88, 94, 'Section A–A')}
    ${path('M 88 102 L 1000 102', { color: CHAMPAGNE, sw: 0.4, opacity: 0.6 })}
  `;
  return wrapSvg(width, height, body);
}

/* ─────────────────────────────────────────────────────────────────────────
   PIECE — console study: plan + elevation + section in one sheet
   ───────────────────────────────────────────────────────────────────────── */
export function pieceDiagramSvg(width = 1200, height = 800): string {
  const body = `
    <!-- Plan view (top-left) -->
    ${room(120, 140, 300, 120, { fill: WASH })}
    ${overline(120, 132, 'Plan — 1:10')}
    <!-- Plan: top and shelf detail -->
    ${path('M 140 160 L 400 160', { color: CHAMPAGNE, sw: 0.5, opacity: 0.55 })}
    ${room(140, 180, 240, 60, { fill: PARCHMENT, fillUrl: '{{id}}-walnut', sw: 0.55 })}
    <!-- Brass leg indicators in plan -->
    ${path('M 140 218 L 140 260', { color: BRONZE, sw: 0.6, opacity: 0.7 })}
    ${path('M 400 218 L 400 260', { color: BRONZE, sw: 0.6, opacity: 0.7 })}

    <!-- Front elevation (center) -->
    ${room(520, 140, 320, 400, { fill: WASH })}
    ${overline(520, 132, 'Front elevation')}
    <!-- Top surface -->
    ${room(520, 140, 320, 28, { fill: PARCHMENT, fillUrl: '{{id}}-grain', sw: 0.7 })}
    <!-- Lower shelf -->
    ${room(540, 380, 280, 20, { fill: PARCHMENT, fillUrl: '{{id}}-walnut', sw: 0.6 })}
    <!-- Legs (4 fluted columns) -->
    ${Array.from({ length: 4 }, (_, i) => {
      const x = 548 + i * 80;
      return `${room(x, 400, 20, 140, { fill: WASH, fillUrl: '{{id}}-flute', sw: 0.6 })}`;
    }).join('')}
    <!-- Apron detail -->
    ${path('M 540 168 L 800 168', { color: INK, sw: 0.4, opacity: 0.55 })}
    ${path('M 548 168 L 548 400', { color: CHAMPAGNE, sw: 0.35, opacity: 0.4 })}
    ${path('M 792 168 L 792 400', { color: CHAMPAGNE, sw: 0.35, opacity: 0.4 })}

    <!-- Side section (right) -->
    ${room(940, 140, 140, 400, { fill: WASH })}
    ${overline(940, 132, 'Side section')}
    <!-- Section top surface -->
    ${room(940, 140, 140, 28, { fill: PARCHMENT, fillUrl: '{{id}}-grain', sw: 0.6 })}
    <!-- Leg section (tapered) -->
    ${path('M 980 168 L 960 540', { color: INK, sw: 0.7 })}
    ${path('M 1020 168 L 1040 540', { color: INK, sw: 0.7 })}
    ${path('M 980 168 L 1020 168', { color: INK, sw: 0.5 })}
    ${path('M 960 540 L 1040 540', { color: INK, sw: 0.7 })}

    <!-- Dimension: overall width -->
    ${dimLine(520, 578, 840, 578, '1 800 mm')}

    <!-- Dimension: height -->
    ${dimLine(486, 140, 486, 540, '900 mm', 16)}

    <!-- Dimension: shelf height -->
    ${dimLine(910, 380, 910, 540, '400 mm', 14)}

    <!-- Material leaders (elevation view) -->
    ${leader(560, 150, 440, 130, 'Book-matched teak veneer')}
    ${leader(600, 410, 520, 460, 'Solid teak leg, fluted')}
    ${leader(680, 390, 760, 500, 'Brass toe detail')}

    <!-- Detail circle: leg-to-apron joint -->
    ${path('M 548 168 L 548 400', { color: CHAMPAGNE, sw: 0.3, opacity: 0.3 })}
    <circle cx="548" cy="400" r="18" fill="none" stroke="${BRONZE}" stroke-width="0.6" stroke-dasharray="4 3" opacity="0.55"/>
    ${caption(572, 424, 'Detail 01')}

    <!-- Title -->
    ${overline(88, 94, 'Console study — workshop drawing')}
    ${path('M 88 102 L 1000 102', { color: CHAMPAGNE, sw: 0.4, opacity: 0.6 })}
  `;
  return wrapSvg(width, height, body);
}

/* ─────────────────────────────────────────────────────────────────────────
   PROCESS — design workflow with phases and deliverables
   ───────────────────────────────────────────────────────────────────────── */
export function processDiagramSvg(width = 1200, height = 800): string {
  const phases = [
    {
      x: 88,
      w: 200,
      label: 'Discovery',
      tasks: ['Client brief', 'Site survey', 'Programme'],
    },
    {
      x: 318,
      w: 200,
      label: 'Concept',
      tasks: ['Spatial study', 'Material palette', 'Precedent'],
    },
    {
      x: 548,
      w: 200,
      label: 'Development',
      tasks: ['Working drawings', 'Specifications', 'Coordination'],
    },
    {
      x: 778,
      w: 200,
      label: 'Production',
      tasks: ['Workshop fabrication', 'Site visits', 'Quality review'],
    },
    {
      x: 1008,
      w: 104,
      label: 'Install',
      tasks: ['Install', 'Sign-off', 'Handover'],
    },
  ];

  const phaseBoxes = phases
    .map((phase) => {
      const headerH = 44;
      const boxH = 280;
      const boxY = 200;
      const header = `${room(phase.x, boxY, phase.w, headerH, { fill: WASH, sw: 0.8 })}
        ${overline(phase.x + 14, boxY + 27, phase.label)}`;
      const body_inner = `${room(phase.x, boxY + headerH, phase.w, boxH - headerH, { sw: 0.6 })}`;
      const tasks = phase.tasks
        .map((task, ti) => {
          const ty = boxY + headerH + 36 + ti * 52;
          return `<circle cx="${phase.x + 16}" cy="${ty - 6}" r="2.5" fill="${BRONZE}" opacity="0.65"/>
            <line x1="${phase.x + 24}" y1="${ty - 6}" x2="${phase.x + phase.w - 16}" y2="${ty - 6}" stroke="${STONE}" stroke-width="0.5" opacity="0.4"/>
            ${serifLabel(phase.x + 16, ty + 10, task, 13)}`;
        })
        .join('');
      return header + body_inner + tasks;
    })
    .join('');

  const arrows = phases
    .slice(0, -1)
    .map((phase) => {
      const ax = phase.x + phase.w + 8;
      const ay = 200 + 22;
      return softArrow(ax, ay, ax + 20, ay, BRONZE);
    })
    .join('');

  // Review gates (diamonds between phases)
  const gates = [317, 547, 777, 1007]
    .map(
      (gx) => `<polygon points="${gx},340 ${gx - 7},352 ${gx},364 ${gx + 7},352" fill="${CHAMPAGNE}" stroke="${INK}" stroke-width="0.5" opacity="0.7"/>`
    )
    .join('');

  // Timeline bar
  const timeline = `
    ${path('M 88 560 L 1112 560', { color: STONE, sw: 0.6, opacity: 0.5 })}
    ${caption(88, 576, 'Week 1–2')}
    ${caption(318, 576, 'Week 3–5')}
    ${caption(548, 576, 'Week 6–10')}
    ${caption(778, 576, 'Week 11–18')}
    ${caption(1008, 576, 'Week 19+')}
    ${phases.map((p) => `<circle cx="${p.x}" cy="560" r="3" fill="${STONE}" opacity="0.5"/>`).join('')}
    <circle cx="1112" cy="560" r="3" fill="${BRONZE}" opacity="0.7"/>
  `;

  const body = `
    ${phaseBoxes}
    ${arrows}
    ${gates}
    ${timeline}
    ${overline(88, 94, 'Studio process — design to installation')}
    ${path('M 88 102 L 1100 102', { color: CHAMPAGNE, sw: 0.4, opacity: 0.6 })}
  `;
  return wrapSvg(width, height, body);
}

/* ─────────────────────────────────────────────────────────────────────────
   LANDING — tower typical floor plan with unit types
   ───────────────────────────────────────────────────────────────────────── */
export function landingDiagramSvg(width = 1200, height = 800): string {
  const body = `
    <!-- Core structure -->
    ${room(480, 250, 200, 300, { fill: PARCHMENT, fillUrl: '{{id}}-grain' })}
    ${serifLabel(522, 408, 'Core', 16)}

    <!-- Unit A (left, 2-bed) — two bedrooms with beds + fitted wardrobes -->
    ${room(120, 150, 340, 200, { fill: WASH })}
    ${serifLabel(132, 178, 'Type A', 16)}
    ${caption(132, 194, '2 Bedroom')}
    ${bed(150, 214, 104, 84)}
    ${lamp(140, 224)}
    ${joinery(150, 304, 104, 12, 4, 'v')}
    ${bed(326, 214, 104, 84)}
    ${lamp(440, 224)}
    ${joinery(326, 304, 104, 12, 4, 'v')}

    <!-- Unit A living + kitchen -->
    ${room(120, 370, 200, 180)}
    ${serifLabel(132, 398, 'Living', 15)}
    ${rug(140, 412, 160, 120)}
    ${sofa(150, 500, 140, 30, 3)}
    ${lamp(140, 508)}
    ${furnSolid(170, 446, 90, 24)}
    ${joinery(150, 380, 110, 10, 4, 'v')}
    ${room(320, 370, 140, 180, { fill: PARCHMENT })}
    ${serifLabel(332, 398, 'Kitchen', 14)}
    ${joinery(326, 410, 128, 16, 4, 'v')}
    ${joinery(438, 410, 16, 120, 4, 'h')}
    ${furnSolid(346, 470, 70, 38)}

    <!-- Unit B (right, 3-bed) — reception with seating + dining -->
    ${room(700, 150, 380, 200, { fill: WASH })}
    ${serifLabel(712, 178, 'Type B', 16)}
    ${caption(712, 194, '3 Bedroom')}
    ${rug(716, 214, 170, 120)}
    ${sofa(724, 300, 150, 30, 3)}
    ${lamp(716, 308)}
    ${furnSolid(750, 250, 96, 26)}
    ${furnSolid(896, 240, 42, 46)}
    ${diningSet(972, 240, 90, 46, 3)}

    <!-- Unit B master + second bedroom -->
    ${room(700, 370, 180, 180)}
    ${serifLabel(712, 398, 'Master', 15)}
    ${bed(736, 410, 120, 96)}
    ${lamp(726, 420)}
    ${joinery(706, 516, 150, 14, 5, 'v')}
    ${room(900, 370, 180, 180, { fill: PARCHMENT })}
    ${serifLabel(912, 398, 'Bed 2', 14)}
    ${bed(936, 410, 108, 88)}
    ${joinery(906, 514, 150, 14, 5, 'v')}

    <!-- Corridor -->
    ${path('M 120 580 L 1080 580 L 1080 620 L 120 620 L 120 580', { color: INK, sw: 0.7 })}
    ${caption(560, 607, 'Corridor — 1.8 m clear width')}

    <!-- Lift / stair core (inside core) -->
    ${path('M 500 270 L 500 390 L 660 390 L 660 270', { color: INK, sw: 0.5, dash: '4 4', opacity: 0.45 })}
    ${caption(530, 340, 'Lifts / stair')}

    <!-- Light arrows -->
    ${softArrow(290, 100, 290, 148)}
    ${softArrow(890, 100, 890, 148)}
    ${caption(250, 92, 'North light', 'middle')}

    <!-- Dimensions -->
    ${dimLine(120, 660, 1080, 660, '38.4 m floor plate')}

    <!-- Unit key -->
    ${room(88, 700, 16, 16, { fill: WASH, sw: 0.6 })}
    ${caption(112, 713, 'Residential unit')}
    ${room(300, 700, 16, 16, { fill: PARCHMENT, sw: 0.6 })}
    ${caption(324, 713, 'Service / kitchen')}

    <!-- Title -->
    ${overline(88, 94, 'Typical floor plan')}
    ${path('M 88 102 L 1000 102', { color: CHAMPAGNE, sw: 0.4, opacity: 0.6 })}
  `;
  return wrapSvg(width, height, body);
}

/* ─────────────────────────────────────────────────────────────────────────
   GALLERY — material study with texture detail
   ───────────────────────────────────────────────────────────────────────── */
export function galleryDiagramSvg(variant: GalleryVariant, width = 480, height = 600): string {
  const ix = 56, iy = 56;
  const iw = width - 112, ih = height - 112;

  const patternMap: Record<GalleryVariant, string> = {
    teak: '{{id}}-grain',
    marble: '{{id}}-vein',
    oak: '{{id}}-flute',
    plaster: '{{id}}-plaster',
    walnut: '{{id}}-walnut',
  };

  const subtitleMap: Record<GalleryVariant, string> = {
    teak: 'Book-matched veneer',
    marble: 'Nero marquina slab',
    oak: 'Fluted solid oak',
    plaster: 'Venetian lime finish',
    walnut: 'American walnut grain',
  };

  const patternId = patternMap[variant];
  const title = variant.charAt(0).toUpperCase() + variant.slice(1);
  const subtitle = subtitleMap[variant];

  const inner = `
    <rect x="${ix + 8}" y="${iy + 8}" width="${iw - 16}" height="${ih - 56}" fill="url(#${patternId})"/>
    <!-- Cross-section line (lower third) -->
    ${path(`M ${ix + 8} ${iy + ih - 56} L ${ix + iw - 8} ${iy + ih - 56}`, { color: INK, sw: 0.55, opacity: 0.4 })}
    <!-- Texture scale callout -->
    ${path(`M ${ix + 20} ${iy + ih - 44} L ${ix + 60} ${iy + ih - 44}`, { color: STONE, sw: 0.5, opacity: 0.5 })}
    ${caption(ix + 22, iy + ih - 30, '1:1 scale')}
  `;

  return wrapSvg(
    width,
    height,
    insetFrame(ix, iy, iw, ih) +
      inner +
      serifLabel(ix + 16, iy + ih - 12, title, 20) +
      caption(ix + 16, iy + ih + 16, subtitle)
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   ROUTER
   ───────────────────────────────────────────────────────────────────────── */
export function diagramSvg(kind: DiagramKind, width?: number, height?: number): string {
  switch (kind) {
    case 'hero':
      return heroDiagramSvg(width ?? 720, height ?? 900);
    case 'featured':
      return featuredDiagramSvg(width ?? 800, height ?? 533);
    case 'plan':
      return planDiagramSvg(width ?? 1200, height ?? 800);
    case 'elevation':
      return elevationDiagramSvg(width ?? 1200, height ?? 800);
    case 'section':
      return sectionDiagramSvg(width ?? 1200, height ?? 800);
    case 'piece':
      return pieceDiagramSvg(width ?? 1200, height ?? 800);
    case 'process':
      return processDiagramSvg(width ?? 1200, height ?? 800);
    case 'landing':
      return landingDiagramSvg(width ?? 1200, height ?? 800);
    case 'teak':
    case 'marble':
    case 'oak':
    case 'plaster':
    case 'walnut':
      return galleryDiagramSvg(kind, width ?? 480, height ?? 600);
    default:
      return planDiagramSvg(width ?? 1200, height ?? 800);
  }
}

/** @deprecated use diagramSvg */
export function diagramSvgForScene(scene: 'hero' | 'featured', width?: number, height?: number): string {
  return diagramSvg(scene, width, height);
}
