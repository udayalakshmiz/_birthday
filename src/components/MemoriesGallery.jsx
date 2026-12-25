import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import CuteCharm from './CuteCharm';
import { birthdayContent } from '../data/birthdayContent';
import { galleryMemories } from '../data/memories';
import { resolvePhoto } from '../hooks/useAssetLoader';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

// Slot positioning classes matching the 8-photo organic sunburst collage layout
const COLLAGE_SLOT_CLASSES = [
  'petal-tl',
  'petal-tr',
  'petal-mid-tl',
  'petal-mid-tr',
  'petal-mid-bl',
  'petal-mid-br',
  'petal-bl',
  'petal-br',
];

/**
 * MemoriesGallery (Section 3: Our Little Universe)
 * 8-photo organic curved collage arranged symmetrically around an open
 * center message area (no "Happy Birthday" text — editable via
 * `birthdayContent.gallery.centerMessage`).
 * Clicking any photo opens a keyboard-accessible Lightbox modal.
 */
export default function MemoriesGallery({ reducedMotion }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  useScrollAnimation(sectionRef, reducedMotion, {
    selector: '[data-reveal], .universe-petal-btn',
    stagger: 0.07,
    y: 26,
  });

  const memoriesToShow = galleryMemories.slice(0, 8);
  const activeMemory = activeIndex !== null ? memoriesToShow[activeIndex] : null;

  // Keyboard navigation inside the Lightbox
  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKey = (event) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % memoriesToShow.length);
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + memoriesToShow.length) % memoriesToShow.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, memoriesToShow.length]);

  return (
    <section id="memories" ref={sectionRef} className="section gallery-section">
      <div className="container">
        <div className="section-header-decorated" style={{ marginBottom: '2.4rem' }}>
          <div className="header-flank is-left">
            <CuteCharm name="penguin-heart" size={102} rotation={-5} animation="bob" duration={5.7} />
          </div>

          <div className="section-header">
            <span className="eyebrow" data-reveal>
              {birthdayContent.gallery.eyebrow}
            </span>
            <h2 className="section-title" data-reveal>
              {birthdayContent.gallery.heading}
            </h2>
            <p className="section-description" data-reveal>
              {birthdayContent.gallery.description}
            </p>
          </div>

          <div className="header-flank is-right">
            <CuteCharm name="kitten-wave" size={98} rotation={5} animation="sway" duration={6.1} flip />
          </div>
        </div>

        {/* 8-Photo Organic Curved Sunburst Collage (no stickers in this section) */}
        <div className="universe-collage-frame" data-reveal>
          <div className="universe-collage-board">
            {memoriesToShow.map((memory, index) => {
              const photoSrc = resolvePhoto(memory.fileName);
              const slotClass = COLLAGE_SLOT_CLASSES[index] || 'petal-tl';
              return (
                <button
                  key={memory.id}
                  type="button"
                  className={`universe-petal-btn ${slotClass}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Open memory ${index + 1}: ${memory.title}`}
                >
                  {photoSrc ? (
                    <>
                      <img
                        src={photoSrc}
                        alt=""
                        aria-hidden="true"
                        className="universe-petal-bg"
                        loading="lazy"
                      />
                      <img
                        src={photoSrc}
                        alt={memory.title}
                        className="universe-petal-fg"
                        loading="lazy"
                      />
                    </>
                  ) : (
                    <div className="universe-petal-placeholder">
                      <ImageIcon size={24} strokeWidth={1.3} />
                      <span>Photo {index + 1}</span>
                    </div>
                  )}
                </button>
              );
            })}

            {/* Clean Centerpiece Personal Message Area (NO "Happy Birthday" text) */}
            <div className="universe-center-message" aria-label="Personal message area">
              <svg
                className="universe-heart-flourish"
                viewBox="0 0 220 34"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 20c14-12 26 8 42-2 12-7 18-12 28-6 14 8 24-4 28-4s14 12 28 4c10-6 16-1 28 6 16 10 28-10 42 2"
                  stroke="#24558A"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                <path
                  d="M110 22s-9-6-9-11.5a5 5 0 0 1 9-3 5 5 0 0 1 9 3C119 16 110 22 110 22Z"
                  fill="#24558A"
                  opacity="0.82"
                />
              </svg>

              <p className="universe-center-text">
                {birthdayContent.gallery.centerMessage}
              </p>

              <span className="universe-center-line" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* Click-to-Enlarge Lightbox Modal */}
      {activeMemory && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeMemory.title}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setActiveIndex(null)}
            aria-label="Close enlarged photograph"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            className="lightbox-nav-btn prev"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev - 1 + memoriesToShow.length) % memoriesToShow.length);
            }}
            aria-label="Previous photograph"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            className="lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-media">
              {resolvePhoto(activeMemory.fileName) ? (
                <img
                  src={resolvePhoto(activeMemory.fileName)}
                  alt={activeMemory.title}
                />
              ) : (
                <div className="photo-placeholder">
                  <ImageIcon size={38} strokeWidth={1.2} />
                  <span className="photo-placeholder-title">{activeMemory.title}</span>
                  <span className="photo-placeholder-hint">
                    Add your real photo to src/assets/photos/ and set fileName in src/data/memories.js
                  </span>
                </div>
              )}
            </div>

            <div className="lightbox-info">
              <h3>{activeMemory.title}</h3>
              <p>{activeMemory.caption}</p>
              {activeMemory.date && (
                <span className="polaroid-date">{activeMemory.date}</span>
              )}
            </div>
          </div>

          <button
            type="button"
            className="lightbox-nav-btn next"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev + 1) % memoriesToShow.length);
            }}
            aria-label="Next photograph"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
