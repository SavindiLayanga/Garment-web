import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import GalleryCarousel from './GalleryCarousel';
import {
  GALLERY_IMAGES,
  getGalleryImageUrl,
  getGalleryFullWidth,
} from '../data/content';

const SWIPE_THRESHOLD = 48;

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [imageLoading, setImageLoading] = useState(true);
  const [fullWidth, setFullWidth] = useState(3000);
  const touchStartX = useRef(null);

  const filteredImages = GALLERY_IMAGES.filter((img) => {
    if (filter === 'all') return true;
    return img.category === filter;
  });

  const currentImage =
    lightboxIndex !== null ? filteredImages[lightboxIndex] ?? null : null;

  const fullSrc = currentImage
    ? getGalleryImageUrl(currentImage.src, 'full', fullWidth)
    : null;

  useEffect(() => {
    const updateWidth = () => setFullWidth(getGalleryFullWidth());
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const openLightbox = useCallback((index) => {
    setFullWidth(getGalleryFullWidth());
    setImageLoading(true);
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setImageLoading(true);
    touchStartX.current = null;
  }, []);

  const goPrev = useCallback(
    (e) => {
      e?.stopPropagation();
      e?.preventDefault();
      setImageLoading(true);
      setLightboxIndex((index) => {
        if (index === null || filteredImages.length === 0) return null;
        return (index - 1 + filteredImages.length) % filteredImages.length;
      });
    },
    [filteredImages.length]
  );

  const goNext = useCallback(
    (e) => {
      e?.stopPropagation();
      e?.preventDefault();
      setImageLoading(true);
      setLightboxIndex((index) => {
        if (index === null || filteredImages.length === 0) return null;
        return (index + 1) % filteredImages.length;
      });
    },
    [filteredImages.length]
  );

  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      if (touchStartX.current === null || filteredImages.length < 2) return;
      const endX = e.changedTouches[0]?.clientX;
      if (endX === undefined) return;
      const delta = touchStartX.current - endX;
      touchStartX.current = null;
      if (Math.abs(delta) < SWIPE_THRESHOLD) return;
      if (delta > 0) goNext();
      else goPrev();
    },
    [filteredImages.length, goNext, goPrev]
  );

  useEffect(() => {
    if (lightboxIndex === null || !fullSrc) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, fullSrc, closeLightbox, goPrev, goNext]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    if (filteredImages.length === 0) {
      setLightboxIndex(null);
      return;
    }
    if (lightboxIndex >= filteredImages.length) {
      setLightboxIndex(filteredImages.length - 1);
    }
  }, [filter, filteredImages.length, lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null || filteredImages.length < 2) return;

    const preload = (index) => {
      const img = filteredImages[index];
      if (!img) return;
      const el = new Image();
      el.src = getGalleryImageUrl(img.src, 'full', fullWidth);
    };

    const prev = (lightboxIndex - 1 + filteredImages.length) % filteredImages.length;
    const next = (lightboxIndex + 1) % filteredImages.length;
    preload(prev);
    preload(next);
  }, [lightboxIndex, filteredImages, fullWidth]);

  const categories = [
    { id: 'all', label: 'All Operations' },
    { id: 'production', label: 'Production Floor' },
    { id: 'prep', label: 'Fabric & Dyeing' },
    { id: 'finished', label: 'Finished Products' },
  ];

  const hasMultiple = filteredImages.length > 1;

  const lightbox =
    currentImage && lightboxIndex !== null && fullSrc ? (
      <div
        className="lightbox-overlay"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Gallery image viewer"
      >
        <button
          type="button"
          className="lightbox-close"
          onClick={(e) => {
            e.stopPropagation();
            closeLightbox();
          }}
          aria-label="Close lightbox"
        >
          &times;
        </button>

        {hasMultiple && (
          <div className="lightbox-controls" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-nav lightbox-nav--prev"
              onClick={goPrev}
              aria-label="Previous image"
            >
              &lt;
            </button>
            <span className="lightbox-counter" aria-live="polite">
              {lightboxIndex + 1} / {filteredImages.length}
            </span>
            <button
              type="button"
              className="lightbox-nav lightbox-nav--next"
              onClick={goNext}
              aria-label="Next image"
            >
              &gt;
            </button>
          </div>
        )}

        <div
          className="lightbox-content"
          onClick={(e) => e.stopPropagation()}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="lightbox-stage">
            <div className="lightbox-img-wrap">
              {imageLoading && (
                <div className="lightbox-loading" aria-hidden="true">
                  Loading…
                </div>
              )}
              <img
                className={`lightbox-img${imageLoading ? ' is-loading' : ''}`}
                src={fullSrc}
                alt={currentImage.alt}
                draggable={false}
                onLoad={() => setImageLoading(false)}
                onError={() => setImageLoading(false)}
              />
            </div>
          </div>

          <p className="lightbox-caption">{currentImage.title}</p>
          {hasMultiple && (
            <p className="lightbox-swipe-hint">Swipe left/right or tap &lt; &gt;</p>
          )}
        </div>
      </div>
    ) : null;

  return (
    <section className="gallery section" id="gallery">
      <div className="gallery__glow" aria-hidden="true" />

      <div className="container">
        <div className="section-header">
          <span className="section-label">Facility Gallery</span>
          <h2 className="section-title">Inside ThreadWorks Facility</h2>
          <p className="section-desc">
            Explore our state-of-the-art infrastructure, yarn storage silos, laser slicing machinery,
            and retail steam finishing bays.
          </p>
        </div>

        <div className="category-tabs-container">
          <div className="category-tabs" role="tablist">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={filter === cat.id}
                className={`category-tab${filter === cat.id ? ' active' : ''}`}
                onClick={() => setFilter(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <GalleryCarousel
        key={filter}
        slides={filteredImages}
        onSlideClick={openLightbox}
      />

      {lightbox && createPortal(lightbox, document.body)}
    </section>
  );
}
