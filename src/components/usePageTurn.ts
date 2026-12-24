import { useEffect, type RefObject } from 'react';

/* Desktop wheel: one roll on the first page turns to the second, and one roll up at the top of
   the second turns back. Touch, keyboard, short scrolling inside the second page stay native. */
export default function usePageTurn(second: RefObject<HTMLElement>) {
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 900px) and (pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lockedUntil = 0;
    const onWheel = (e: WheelEvent) => {
      if (!wide.matches || e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX) || document.querySelector('dialog[open]')) return;
      const now = performance.now();
      if (now < lockedUntil) { e.preventDefault(); return; }
      const head = document.querySelector<HTMLElement>('.top')!.offsetHeight;
      const top = second.current!.offsetTop - head;
      const y = window.scrollY;
      const to = e.deltaY > 0 && y < top - 2 ? top : e.deltaY < 0 && y > 0 && y <= top + 2 ? 0 : null;
      if (to === null) return;
      e.preventDefault();
      lockedUntil = now + 750;
      window.scrollTo({ top: to, behavior: calm.matches ? 'auto' : 'smooth' });
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [second]);
}
