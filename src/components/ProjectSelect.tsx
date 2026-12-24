import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { DesignProject } from '../data/designs';
import ButtonLink from './ButtonLink';
import Shot from './Shot';

const STEP_MS = 4000;

/* Same behaviour as the design portfolio's Portfolio Select: the list picks a project, the
   screen shows it, and it steps by itself until the visitor hovers, focuses or taps. */
export default function ProjectSelect({ list }: { list: DesignProject[] }) {
  const [current, setCurrent] = useState(0);
  const [held, setHeld] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const running = !held && !still;
  const p = list[current];

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setCurrent((c) => (c + 1) % list.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [running, current, list.length]);

  const onKey = (e: KeyboardEvent) => {
    const dir = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (current + dir + list.length) % list.length;
    setCurrent(next);
    tabs.current[next]?.focus();
  };

  return (
    <div
      className="select"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHeld(false); }}
      onFocus={() => setHeld(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHeld(false); }}
    >
      <div className="select__list" role="tablist" aria-label="Chọn dự án" onKeyDown={onKey}>
        {list.map((d, i) => (
          <button
            key={d.slug} type="button" role="tab" id={`tab-${d.slug}`} aria-controls="select-screen"
            ref={(el) => { tabs.current[i] = el; }}
            aria-selected={i === current} tabIndex={i === current ? 0 : -1}
            onMouseEnter={() => setCurrent(i)} onClick={() => setCurrent(i)}
          >
            {d.name}<span>{d.kind}</span>
          </button>
        ))}
      </div>
      <div className="select__screen" role="tabpanel" id="select-screen" aria-labelledby={`tab-${p.slug}`}>
        <div className="select__shot">
          <Shot project={p} />
          {running && <i key={p.slug} className="select__bar" style={{ animationDuration: `${STEP_MS}ms` }} />}
        </div>
        <div className="select__info">
          <div><h2>{p.name}</h2><p className="meta">{p.meta}</p><p>{p.text}</p></div>
          <ButtonLink to={`/design/${p.slug}`}>Xem dự án</ButtonLink>
        </div>
      </div>
    </div>
  );
}
