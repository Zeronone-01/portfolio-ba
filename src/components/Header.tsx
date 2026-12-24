import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cvUrl } from '../cv';

export default function Header() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const { key } = useLocation();

  useEffect(() => setOpen(false), [key]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  return (
    <header className="top" ref={root}>
      <div className="top__row wrap">
        <Link to="/">Home</Link>
        <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Đóng' : 'Menu'}</button>
        <Link to="/#lien-he">Thông tin liên hệ</Link>
      </div>
      <nav id="menu" className="top__menu wrap" hidden={!open} aria-label="Menu chính">
        <Link to="/#du-an">Dự án</Link>
        <Link to="/chia-ve">Bài phân tích chia vé</Link>
        <Link to="/design">Dự án design</Link>
        <Link to="/#ho-so">Hồ sơ</Link>
        <a href={cvUrl} target="_blank" rel="noopener noreferrer">CV (PDF)</a>
      </nav>
    </header>
  );
}
