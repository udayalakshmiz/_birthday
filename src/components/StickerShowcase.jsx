import { useRef, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import CuteCharm from './CuteCharm';
import { birthdayContent } from '../data/birthdayContent';
import { personalCutoutPhotos } from '../data/memories';
import { resolvePhoto } from '../hooks/useAssetLoader';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

/**
 * EditorialPhotoTile
 * Renders a real photograph inside the editorial "Chinnuluuu" bento grid
 * using a softly blurred background echo + sharp uncropped foreground photo
 * so zero faces or details are ever cut off!
 */
function EditorialPhotoTile({ photo, className = '' }) {
  const [popped, setPopped] = useState(false);
  const imgSrc = resolvePhoto(photo?.fileName);

  const handlePop = () => {
    setPopped(false);
    requestAnimationFrame(() => setPopped(true));
  };

  return (
    <button
      type="button"
      onClick={handlePop}
      onAnimationEnd={() => setPopped(false)}
      className={`ed-tile ed-photo-tile ${className} ${popped ? 'is-popped' : ''}`}
      aria-label={photo?.alt || 'Birthday photograph'}
    >
      {imgSrc ? (
        <>
          <img
            src={imgSrc}
            alt=""
            aria-hidden="true"
            className="ed-photo-bg"
            loading="lazy"
            draggable={false}
          />
          <img
            src={imgSrc}
            alt={photo.alt || 'Birthday photograph'}
            className="ed-photo-fg"
            loading="lazy"
            draggable={false}
          />
        </>
      ) : (
        <div className="ed-tile-empty">
          <ImageIcon size={20} strokeWidth={1.35} />
        </div>
      )}
    </button>
  );
}

/**
 * StickerShowcase (Section 4: Personal Cutouts)
 * Full 11-photo editorial blue bento collage matching the original magazine
 * layout around the deep midnight-navy "Chinnuluuu" centerpiece.
 */
export default function StickerShowcase({ reducedMotion }) {
  const sectionRef = useRef(null);

  useScrollAnimation(sectionRef, reducedMotion, {
    selector: '[data-reveal], .ed-tile, .ed-center-name',
    stagger: 0.045,
    y: 18,
  });

  const { eyebrow, heading, topNote, dateLabel, centerName, cornerLine1, cornerLine2 } =
    birthdayContent.stickerBoard;

  return (
    <section id="stickers" ref={sectionRef} className="section">
      <div className="container">
        <div className="section-header-decorated" style={{ marginBottom: '2.2rem' }}>
          <div className="header-flank is-left">
            <CuteCharm name="kitten-moon" size={106} rotation={-5} animation="float" duration={6.8} />
          </div>

          <div className="section-header">
            <span className="eyebrow" data-reveal>
              {eyebrow}
            </span>
            <h2 className="section-title" data-reveal>
              {heading}
            </h2>
          </div>

          <div className="header-flank is-right">
            <CuteCharm name="penguin-couple" size={118} rotation={4} animation="sway" duration={6.5} />
          </div>
        </div>

        <div className="editorial-poster" data-reveal>
          {/* Architectural Midnight-Navy L-Bracket Corners */}
          <span className="ed-bracket ed-bracket-tl" aria-hidden="true" />
          <span className="ed-bracket ed-bracket-br" aria-hidden="true" />

          <div className="editorial-bento-grid">
            {/* Top-left editable text area */}
            <div className="ed-top-note" aria-label="Editable message area">
              <p className="ed-top-note-text">{topNote}</p>
              {dateLabel && <span className="ed-top-date">{dateLabel}</span>}
            </div>

            {/* ALL 11 Real Photos Filling Every Single Tile of the Original Grid! */}
            <EditorialPhotoTile photo={personalCutoutPhotos[0]} className="ed-slot-1" />
            <EditorialPhotoTile photo={personalCutoutPhotos[1]} className="ed-slot-2" />
            <EditorialPhotoTile photo={personalCutoutPhotos[2]} className="ed-slot-3" />
            <EditorialPhotoTile photo={personalCutoutPhotos[3]} className="ed-slot-4" />
            <EditorialPhotoTile photo={personalCutoutPhotos[4]} className="ed-slot-5" />

            {/* Deep Midnight-Navy Centerpiece Name Block */}
            <div className="ed-center-name">
              <span>{centerName}</span>
            </div>

            <EditorialPhotoTile photo={personalCutoutPhotos[5]} className="ed-slot-6" />
            <EditorialPhotoTile photo={personalCutoutPhotos[6]} className="ed-slot-7" />
            <EditorialPhotoTile photo={personalCutoutPhotos[7]} className="ed-slot-8" />
            <EditorialPhotoTile photo={personalCutoutPhotos[8]} className="ed-slot-9" />
            <EditorialPhotoTile photo={personalCutoutPhotos[9]} className="ed-slot-10" />
            <EditorialPhotoTile photo={personalCutoutPhotos[10]} className="ed-slot-11" />

            {/* Bottom-right "Official 21!" signature corner */}
            <div className="ed-corner-badge">
              <span>{cornerLine1}</span>
              <span>{cornerLine2}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
