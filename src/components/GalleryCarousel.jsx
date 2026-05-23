import { useRef, useState, useEffect, useCallback } from 'react';
import { getGalleryImageUrl } from '../data/content';

const CATEGORY_LABELS = {
  production: 'Production Floor',
  prep: 'Fabric & Dyeing',
  finished: 'Finished Products',
};

function CarouselArrow({ direction, onClick, disabled, label }) {
  return (
    <button
      type="button"
      className={`carousel-arrow carousel-arrow--${direction}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        {direction === 'prev' ? (
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </svg>
    </button>
  );
}

export default function GalleryCarousel({ slides, onSlideClick }) {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const getScrollStep = useCallback(() => {
    const track = trackRef.current;
    if (!track?.firstElementChild) return 0;
    const card = track.firstElementChild;
    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    return card.getBoundingClientRect().width + gap;
  }, []);

  const updateControls = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth - 2;
    setCanPrev(track.scrollLeft > 2);
    setCanNext(track.scrollLeft < maxScroll);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    track.scrollLeft = 0;
    updateControls();

    const onScroll = () => updateControls();
    track.addEventListener('scroll', onScroll, { passive: true });

    const ro = new ResizeObserver(() => updateControls());
    ro.observe(track);

    return () => {
      track.removeEventListener('scroll', onScroll);
      ro.disconnect();
    };
  }, [slides, updateControls]);

  const scrollByStep = useCallback(
    (direction) => {
      const track = trackRef.current;
      if (!track) return;
      track.scrollBy({
        left: direction * getScrollStep(),
        behavior: 'smooth',
      });
    },
    [getScrollStep]
  );

  if (slides.length === 0) {
    return (
      <p className="gallery-carousel-empty">No images in this category.</p>
    );
  }

  return (
    <div className="carousel-layout gallery-carousel">
      <CarouselArrow
        direction="prev"
        onClick={() => scrollByStep(-1)}
        disabled={!canPrev}
        label="Previous image"
      />

      <div className="carousel-viewport">
        <div className="carousel-track" ref={trackRef}>
          {slides.map((slide, index) => (
            <article
              key={`${slide.title}-${slide.src}`}
              className="carousel-card carousel-card--interactive"
              onClick={() => onSlideClick?.(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSlideClick?.(index);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`View ${slide.title}`}
            >
              <div className="carousel-card__media">
                <img
                  src={getGalleryImageUrl(slide.src, 'carousel')}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                <span className="carousel-card__zoom-hint" aria-hidden="true">
                  View full size
                </span>
              </div>
              <div className="carousel-card__body">
                <span className="carousel-card__category">
                  {CATEGORY_LABELS[slide.category] ?? slide.category}
                </span>
                <h3 className="carousel-card__title">{slide.title}</h3>
                <p className="carousel-card__desc">{slide.alt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CarouselArrow
        direction="next"
        onClick={() => scrollByStep(1)}
        disabled={!canNext}
        label="Next image"
      />
    </div>
  );
}
