import { useEffect } from 'react';
import { gsap } from 'gsap';

// Light desktop-only hover interaction: subtle magnetic pull + scale/tilt on small interactive items.
// One delegated pointermove listener, throttled to one update per animation frame. Transform only.
const SEL = 'button, a, .rounded-lg, .rounded-xl, img';
const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useMouseFx() {
  useEffect(() => {
    if (!fine()) return;
    let cur: HTMLElement | null = null;
    let qx: any = null, qy: any = null, qr: any = null, qt: any = null;
    let px = 0, py = 0, raf = 0;

    const reset = (el: HTMLElement | null) => {
      if (!el) return;
      gsap.to(el, { x: 0, y: 0, scale: 1, rotateX: 0, rotateY: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform,willChange' });
      el.classList.remove('fx-hover');
    };
    const apply = () => {
      raf = 0;
      const t = (document.elementFromPoint(px, py) as HTMLElement | null)?.closest<HTMLElement>(SEL) || null;
      const target = t && !t.closest('#stage2d') && t.getBoundingClientRect().width <= 520 ? t : null;
      if (target !== cur) {
        reset(cur);
        cur = target;
        if (cur) {
          cur.style.willChange = 'transform';
          gsap.set(cur, { transformPerspective: 900 });
          qx = gsap.quickTo(cur, 'x', { duration: 0.25, ease: 'power3' });
          qy = gsap.quickTo(cur, 'y', { duration: 0.25, ease: 'power3' });
          qr = gsap.quickTo(cur, 'rotateY', { duration: 0.25, ease: 'power3' });
          qt = gsap.quickTo(cur, 'rotateX', { duration: 0.25, ease: 'power3' });
          gsap.to(cur, { scale: 1.035, duration: 0.25, ease: 'power3.out' });
          cur.classList.add('fx-hover');
        }
      }
      if (cur && qx) {
        const r = cur.getBoundingClientRect();
        const nx = (px - (r.left + r.width / 2)) / (r.width / 2), ny = (py - (r.top + r.height / 2)) / (r.height / 2);
        qx(nx * 4); qy(ny * 3); qr(nx * 3); qt(-ny * 3);
      }
    };
    const move = (e: PointerEvent) => { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(apply); };
    const leave = () => { reset(cur); cur = null; };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); if (raf) cancelAnimationFrame(raf); reset(cur); };
  }, []);
}
