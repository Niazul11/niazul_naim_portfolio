import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Content, Language } from './content';
import {
  NEGATIVE,
  PATIENTS,
  POSITIVE,
  SYMPTOMS,
  getLayout,
  isFilled,
  percent,
  type Layout,
  type View,
} from './study';

const MOVE_MS = 1100;
const MAX_DELAY_MS = 500;
const EMPTY = 0.2;

interface Dot {
  x: number;
  y: number;
  fill: number;
  red: number;
}

function ease(t: number): number {
  return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
}

function getTargets(layout: Layout, view: View): Dot[] {
  const points = view === 'together' ? layout.together : layout.grouped;
  return points.map((point, i) => ({
    ...point,
    fill: isFilled(i, view) ? 1 : EMPTY,
    red: view !== 'together' && i < POSITIVE ? 1 : 0,
  }));
}

export function PatientDots({ text, language }: { text: Content['study']; language: Language }) {
  const [view, setView] = useState<View>('together');
  const [width, setWidth] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const lastWidthRef = useRef(0);

  // Measured before the first paint, so the page below does not jump
  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => setWidth(Math.floor(box.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // Split the crowd into two groups once the visitor can see it
  useEffect(() => {
    const box = boxRef.current;
    if (!box || view !== 'together') return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        if (entry.isIntersecting) timer = window.setTimeout(() => setView('result'), 1400);
      },
      { threshold: 0.45 }
    );
    observer.observe(box);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [view]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || !width) return;

    const layout = getLayout(width);
    const targets = getTargets(layout, view);
    const scale = window.devicePixelRatio || 1;
    canvas.width = width * scale;
    canvas.height = layout.height * scale;
    context.scale(scale, scale);

    const draw = () => {
      const style = getComputedStyle(canvas);
      const ink = style.getPropertyValue('--ink');
      const red = style.getPropertyValue('--red');
      context.clearRect(0, 0, width, layout.height);
      for (const dot of dotsRef.current) {
        const parts: [string, number][] = [
          [ink, dot.fill * (1 - dot.red)],
          [red, dot.fill * dot.red],
        ];
        for (const [color, alpha] of parts) {
          if (alpha < 0.01) continue;
          context.globalAlpha = alpha;
          context.fillStyle = color;
          context.beginPath();
          context.arc(dot.x, dot.y, layout.radius, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    const dark = window.matchMedia('(prefers-color-scheme: dark)');
    dark.addEventListener('change', draw);

    const resized = lastWidthRef.current !== width;
    lastWidthRef.current = width;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let frame = 0;
    if (resized || still) {
      dotsRef.current = targets;
      draw();
    } else {
      const from = dotsRef.current;
      const started = performance.now();
      const tick = (now: number) => {
        dotsRef.current = targets.map((target, i) => {
          const delay = (target.x / width) * MAX_DELAY_MS;
          const t = ease(Math.max(0, Math.min(1, (now - started - delay) / MOVE_MS)));
          return {
            x: from[i].x + (target.x - from[i].x) * t,
            y: from[i].y + (target.y - from[i].y) * t,
            fill: from[i].fill + (target.fill - from[i].fill) * t,
            red: from[i].red + (target.red - from[i].red) * t,
          };
        });
        draw();
        if (now - started < MOVE_MS + MAX_DELAY_MS) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frame);
      dark.removeEventListener('change', draw);
    };
  }, [view, width]);

  const layout = width ? getLayout(width) : null;
  const symptom = SYMPTOMS.find((s) => s.id === view);
  const number = new Intl.NumberFormat(language === 'bn' ? 'bn-BD' : 'en-US', { maximumFractionDigits: 1 });
  const groups = [
    { name: text.positive, count: symptom?.positive, total: POSITIVE },
    { name: text.negative, count: symptom?.negative, total: NEGATIVE },
  ];
  const describe = (group: (typeof groups)[number]) =>
    group.count === undefined
      ? text.people(number.format(group.total))
      : text.share(number.format(percent(group.count, group.total)), number.format(group.count), number.format(group.total));

  const sentence = view === 'together' ? text.together(number.format(PATIENTS)) : text.findings[view];

  return (
    <div className="study">
      <div className="dots" ref={boxRef} style={{ height: layout?.height }}>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`${text.canvasLabel} ${groups.map((g) => `${g.name}: ${describe(g)}`).join('. ')}`}
        />
        {layout &&
          groups.map((group, i) => (
            <div
              key={group.name}
              className={`dots-label ${i === 0 ? 'is-positive' : ''}`}
              style={{
                left: layout.blocks[i].x,
                top: layout.blocks[i].y,
                width: layout.blocks[i].width,
                opacity: view === 'together' ? 0 : 1,
              }}
              aria-hidden="true"
            >
              <strong>{group.name}</strong>
              <span>{describe(group)}</span>
            </div>
          ))}
      </div>

      <div className="choices" role="group" aria-label={text.choose}>
        <button type="button" aria-pressed={view === 'result' || view === 'together'} onClick={() => setView('result')}>
          {text.testResult}
        </button>
        {SYMPTOMS.map((s) => (
          <button key={s.id} type="button" aria-pressed={view === s.id} onClick={() => setView(s.id)}>
            {text.symptoms[s.id]}
          </button>
        ))}
      </div>

      <p className="finding" aria-live="polite">
        {sentence}
      </p>
    </div>
  );
}
