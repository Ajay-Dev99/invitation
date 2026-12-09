import { useEffect } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';

export function GalleryLightbox({ items, activeIndex, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const current = items[activeIndex];

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close gallery"
      >
        <CloseIcon size={20} />
      </button>

      <button
        type="button"
        className="lightbox-btn lightbox-prev"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous photo"
      >
        <ChevronLeftIcon size={22} />
      </button>

      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <img src={current.src} alt={current.alt} className="lightbox-img" />
        <p className="lightbox-caption">
          {current.caption} · {activeIndex + 1} / {items.length}
        </p>
      </div>

      <button
        type="button"
        className="lightbox-btn lightbox-next"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next photo"
      >
        <ChevronRightIcon size={22} />
      </button>
    </div>
  );
}
