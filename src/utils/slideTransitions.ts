import { useCallback, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Slide-mode cinematic transitions (transform / opacity / clip-path only) ----------
export function useSlideDirector(chapterIndex: number, enabled: boolean, navigate: (i: number) => void, total: number) {
  const idxRef = useRef(chapterIndex);
  idxRef.current = chapterIndex;
  const queue = useRef<number[]>([]);
  const busy = useRef(false);
  const dir = useRef(1);
  const pending = useRef(false);
  const first = useRef(true);

  const pump = useCallback(() => {
    if (busy.current || !queue.current.length) return;
    const next = queue.current.shift()!;
    if (next === idxRef.current) { pump(); return; }
    dir.current = next > idxRef.current ? 1 : -1;
    if (!enabled || reduced()) { navigate(next); return; }
    busy.current = true;
    const sec = document.querySelector<HTMLElement>('main > section');
    if (!sec) { busy.current = false; navigate(next); return; }
    pending.current = true;
    navigate(next);
    if (window.matchMedia('(min-width: 1024px)').matches) {
      try {
        const ghost = sec.cloneNode(true) as HTMLElement;
        const r = sec.getBoundingClientRect();
        Object.assign(ghost.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', margin: '0', zIndex: '15', pointerEvents: 'none' });
        ghost.setAttribute('aria-hidden', 'true');
        document.body.appendChild(ghost);
        gsap.to(ghost, { autoAlpha: 0, scale: 0.965, y: -18 * dir.current, duration: 0.45, ease: 'power2.in', onComplete: () => ghost.remove() });
      } catch { /* ignore */ }
    }
  }, [enabled, navigate]);

  const planned = useRef(chapterIndex);
  if (!busy.current && !queue.current.length) planned.current = chapterIndex;
  const request = useCallback((i: number) => {
    const target = ((i % total) + total) % total;
    if (queue.current.length >= 3) return; // ignore excess presses while transitions are queued
    planned.current = target;
    queue.current.push(target);
    pump();
  }, [pump, total]);
  const step = useCallback((d: number) => request(planned.current + d), [request]);

  useEffect(() => {
    if (!enabled) { busy.current = false; queue.current = []; return; }
    const sec = document.querySelector<HTMLElement>('main > section');
    if (!sec) return;
    if (first.current) { first.current = false; if (reduced()) return; }
    const d = dir.current;
    const tl = gsap.timeline();
    tl.call(() => { busy.current = false; pending.current = false; pump(); }, [], 0.7);
    const from = d > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';
    tl.fromTo(sec, { autoAlpha: 0, scale: 1.02, clipPath: from },
      { autoAlpha: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'expo.out', clearProps: 'clipPath,transform,opacity,visibility' }, 0);
    const heads = Array.from(sec.querySelectorAll<HTMLElement>('h1, h2')).slice(0, 2);
    if (heads.length) tl.from(heads, { y: 36, autoAlpha: 0, duration: 0.8, ease: 'expo.out', stagger: 0.1, clearProps: 'all' }, 0.2);
    const blocks = Array.from(sec.querySelectorAll<HTMLElement>(':scope > div ~ div > *')).slice(0, 8);
    if (blocks.length) tl.from(blocks, { y: 26, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06, clearProps: 'all' }, 0.3);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterIndex, enabled]);

  return { request, step };
}
