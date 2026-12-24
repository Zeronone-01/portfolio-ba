import { useEffect, useRef } from 'react';

export interface Photo { src: string; alt: string; name: string }

/* Full-screen picture viewer: click the picture for the next one, Esc or the button to close. */
export default function Lightbox({ photos, index, onChange }: { photos: Photo[]; index: number | null; onChange: (i: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const d = ref.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const go = (step: number) => onChange((index! + step + photos.length) % photos.length);
  const p = photos[index ?? 0];
  return (
    <dialog
      ref={ref} className="box" aria-label="Xem ảnh dự án"
      onClose={() => onChange(null)}
      onClick={(e) => { if (e.target === e.currentTarget) onChange(null); }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
    >
      {open && (
        <>
          <img src={p.src} alt={p.alt} width="1600" height="900" onClick={() => go(1)} />
          <div className="box__bar">
            <p aria-live="polite">{p.name}, {index + 1}/{photos.length}</p>
            <button type="button" onClick={() => go(1)}>Tiếp</button>
            <button type="button" onClick={() => onChange(null)}>Đóng</button>
          </div>
        </>
      )}
    </dialog>
  );
}
