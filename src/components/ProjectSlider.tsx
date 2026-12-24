import { useEffect, useRef, useState, type ReactNode } from 'react';

export interface Slide { name: string; pic: ReactNode; body: ReactNode }

const STEP_MS = 9000;

/* One picture and one dot per project. Pictures slide; the dots stay put and the text below swaps.
   Runs by itself; keyboard focus or an open picture holds it, and a click restarts the wait. */
export default function ProjectSlider({ slides, hold }: { slides: Slide[]; hold: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [held, setHeld] = useState(false);
  const [touched, setTouched] = useState(0);
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const go = (i: number) => {
    const t = track.current!;
    t.scrollTo({ left: (t.children[i % slides.length] as HTMLElement).offsetLeft, behavior: still ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    if (hold || held || still) return;
    const id = window.setTimeout(() => go(current + 1), STEP_MS);
    return () => window.clearTimeout(id);
  }, [hold, held, still, current, touched]);

  const off = (i: number) => (i === current ? {} : { inert: '' });
  return (
    <section
      id="du-an" className="slider" aria-label="Các dự án"
      onClick={() => setTouched((n) => n + 1)}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) setHeld(true); }} onBlur={() => setHeld(false)}
    >
      <div className="slider__track" ref={track} onScroll={(e) => setCurrent(Math.round(e.currentTarget.scrollLeft / (e.currentTarget.scrollWidth / slides.length)))}>
        {slides.map((s, i) => <div key={s.name} className="slider__pic" {...off(i)}>{s.pic}</div>)}
      </div>
      <div className="dots">
        {slides.map((s, i) => (
          <button key={s.name} type="button" aria-label={s.name} aria-current={i === current} onClick={() => go(i)} />
        ))}
      </div>
      <div className="slider__text">
        {slides.map((s, i) => (
          <article key={s.name} className={'item' + (i === current ? ' is-on' : '')} {...off(i)}>
            <h2>{s.name}</h2>
            {s.body}
          </article>
        ))}
      </div>
    </section>
  );
}
