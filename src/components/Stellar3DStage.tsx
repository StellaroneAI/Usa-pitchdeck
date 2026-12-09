import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import type { ChapterMeta } from '../data/pitchData';

// 2D replacement for the former Three.js stage: dark base, subtle glows,
// SVG contour lines and a glowing winding "road" that morphs per chapter.
// Kept purely decorative and placed behind the text (never through it).
const ROADS = [
  'M1040 940 C 980 720 1320 640 1120 460 C 940 320 1220 160 1100 -40',
  'M1120 940 C 1220 740 860 660 1040 480 C 1200 320 920 200 980 -40',
  'M980 940 C 920 780 1200 620 1080 440 C 960 260 1260 160 1160 -40',
  'M1100 940 C 1080 720 1280 680 1180 500 C 1080 320 940 220 1020 -40',
  'M1020 940 C 1120 760 980 620 1100 460 C 1220 300 1080 140 1120 -40',
];

function contour(k: number) {
  let d = `M -50 ${60 + k * 52}`;
  for (let x = 0; x <= 1560; x += 60) d += ` L ${x} ${(60 + k * 52 + Math.sin(x * 0.004 + k * 0.6) * 34 + Math.sin(x * 0.011 + k) * 14).toFixed(1)}`;
  return d;
}

export default function Stellar3DStage({ activeChapter }: { activeChapter: ChapterMeta; [k: string]: unknown }) {
  const roadRef = useRef<SVGPathElement>(null);
  const dimRef = useRef<SVGPathElement>(null);
  const idx = Math.max(0, parseInt(activeChapter.index, 10) - 1);

  useEffect(() => {
    const d = ROADS[idx % ROADS.length];
    dimRef.current?.setAttribute('d', d);
    const road = roadRef.current;
    if (!road) return;
    road.setAttribute('d', d);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const len = road.getTotalLength();
    gsap.fromTo(road, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.out' });
  }, [idx]);

  return (
    <div id="stage2d" aria-hidden="true">
      <div className="g g1" />
      <div className="g g2" />
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <g className="contours">{Array.from({ length: 17 }, (_, k) => <path key={k} d={contour(k)} />)}</g>
        <path ref={dimRef} className="roaddim" />
        <path ref={roadRef} className="road" />
      </svg>
    </div>
  );
}
