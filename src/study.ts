// Counts from the published dataset (doi.org/10.17632/t2h5528tc4.1).
// Only totals are used here, no single patient's answers.
export const POSITIVE = 630;
export const NEGATIVE = 388;
export const PATIENTS = POSITIVE + NEGATIVE;

export type SymptomId = 'fatigue' | 'appetite' | 'nausea' | 'belly' | 'rash' | 'bleeding';
export type View = 'together' | 'result' | SymptomId;

export const SYMPTOMS: { id: SymptomId; positive: number; negative: number }[] = [
  { id: 'fatigue', positive: 628, negative: 159 },
  { id: 'appetite', positive: 625, negative: 116 },
  { id: 'nausea', positive: 622, negative: 255 },
  { id: 'belly', positive: 147, negative: 218 },
  { id: 'rash', positive: 133, negative: 91 },
  { id: 'bleeding', positive: 45, negative: 11 },
];

export interface Point {
  x: number;
  y: number;
}

export interface Block extends Point {
  width: number;
}

export interface Layout {
  height: number;
  radius: number;
  together: Point[];
  grouped: Point[];
  blocks: [Block, Block];
}

const LABEL_HEIGHT = 68;

// Same "random" numbers on every visit, so the picture never changes by itself
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function spreadOut(width: number, height: number, radius: number): Point[] {
  const random = seeded(1018);
  const rows = Math.round(Math.sqrt((PATIENTS * height) / width));
  const points: Point[] = [];
  for (let row = 0; row < rows; row++) {
    const inThisRow = Math.floor(((row + 1) * PATIENTS) / rows) - Math.floor((row * PATIENTS) / rows);
    for (let i = 0; i < inThisRow; i++) {
      points.push({
        x: Math.max(radius, Math.min(width - radius, ((i + 0.1 + random() * 0.8) * width) / inThisRow)),
        y: Math.max(radius, Math.min(height - radius, ((row + 0.1 + random() * 0.8) * height) / rows)),
      });
    }
  }
  for (let i = points.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [points[i], points[j]] = [points[j], points[i]];
  }
  return points;
}

// Dots 0 to 629 are the positive patients, the rest are the negative ones.
// Wide screens show the two groups side by side, phones show them one above the other.
export function getLayout(width: number): Layout {
  const grouped: Point[] = [];
  let blocks: [Block, Block];
  let height: number;
  let step: number;

  if (width >= 700) {
    const rows = 16;
    const gap = 48;
    const leftColumns = Math.ceil(POSITIVE / rows);
    const rightColumns = Math.ceil(NEGATIVE / rows);
    step = (width - gap) / (leftColumns + rightColumns);
    const rightStart = leftColumns * step + gap;
    blocks = [
      { x: 0, y: 0, width: leftColumns * step },
      { x: rightStart, y: 0, width: rightColumns * step },
    ];
    for (let i = 0; i < PATIENTS; i++) {
      const n = i < POSITIVE ? i : i - POSITIVE;
      grouped.push({
        x: (i < POSITIVE ? 0 : rightStart) + (Math.floor(n / rows) + 0.5) * step,
        y: LABEL_HEIGHT + ((n % rows) + 0.5) * step,
      });
    }
    height = LABEL_HEIGHT + rows * step;
  } else {
    const columns = 30;
    const gap = 20;
    step = width / columns;
    const secondStart = LABEL_HEIGHT + Math.ceil(POSITIVE / columns) * step + gap;
    blocks = [
      { x: 0, y: 0, width },
      { x: 0, y: secondStart, width },
    ];
    for (let i = 0; i < PATIENTS; i++) {
      const n = i < POSITIVE ? i : i - POSITIVE;
      grouped.push({
        x: ((n % columns) + 0.5) * step,
        y: (i < POSITIVE ? 0 : secondStart) + LABEL_HEIGHT + (Math.floor(n / columns) + 0.5) * step,
      });
    }
    height = secondStart + LABEL_HEIGHT + Math.ceil(NEGATIVE / columns) * step;
  }

  const radius = step * 0.33;
  return { height, radius, grouped, blocks, together: spreadOut(width, height, radius) };
}

// Is this dot filled in the chosen view?
export function isFilled(index: number, view: View): boolean {
  const symptom = SYMPTOMS.find((s) => s.id === view);
  if (!symptom) return true;
  return index < POSITIVE ? index < symptom.positive : index - POSITIVE < symptom.negative;
}

export function percent(part: number, whole: number): number {
  return Math.round((part / whole) * 1000) / 10;
}
