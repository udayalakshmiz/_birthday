import { useRef, useState } from 'react';
import { Heart, Image as ImageIcon, MailOpen, RotateCcw } from 'lucide-react';
import PhotoSticker from './PhotoSticker';
import CuteCharm from './CuteCharm';
import { birthdayContent } from '../data/birthdayContent';
import { getStickerById } from '../data/stickers';
import { resolvePhoto } from '../hooks/useAssetLoader';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

/**
 * BirthdayLetter (Section 7: A Letter From Me)
 * Interactive icy-blue & soft-white 3D animated envelope with a silver wax seal.
 * Clicking opens the flap, slides up the letter peek, and unveils a
 * handwritten-style multi-paragraph birthday letter.
 */
export default function BirthdayLetter({ reducedMotion }) {
  const sectionRef = useRef(null);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showLetterSheet, setShowLetterSheet] = useState(false);

  useScrollAnimation(sectionRef, reducedMotion);

  const letter = birthdayContent.letter;
  const attachedPhoto = resolvePhoto(letter.attachedPhotoFile);

  const handleOpen = () => {
    if (envelopeOpen) return;
    setEnvelopeOpen(true);
    setTimeout(() => {
      setShowLetterSheet(true);
    }, reducedMotion ? 80 : 620);
  };

  const handleClose = () => {
    setShowLetterSheet(false);
    setTimeout(() => {
      setEnvelopeOpen(false);
    }, reducedMotion ? 60 : 180);
  };

  return (
    <section id="letter" ref={sectionRef} className="section letter-section">
      {/* Subtle floating couple & solo stickers framing the letter */}
      <div
        className="floating-sticker-slot hide-mobile"
        style={{ bottom: '14%', right: '7%' }}
      >
        <PhotoSticker sticker={getStickerById('us-3')} size={128} rotation={8} />
      </div>
      <div
        className="floating-sticker-slot hide-mobile"
        style={{ top: '18%', left: '7%' }}
      >
        <PhotoSticker sticker={getStickerById('her-3')} size={116} rotation={-9} />
      </div>

      {/* Cute penguin & waving kitten keeping the letter company */}
      <div
        className="cute-charm-slot hide-mobile"
        style={{ bottom: '14%', left: '8%' }}
      >
        <CuteCharm name="penguin-heart" size={94} rotation={-5} animation="bob" duration={5.8} />
      </div>
      <div
        className="cute-charm-slot hide-mobile"
        style={{ top: '18%', right: '9%' }}
      >
        <CuteCharm name="kitten-wave" size={92} rotation={6} animation="sway" duration={6.3} delay={0.4} />
      </div>

      <div className="container">
        <div className="section-header-decorated" style={{ marginBottom: '2.5rem' }}>
          <div className="header-flank is-left">
            <CuteCharm name="penguin-couple" size={102} rotation={-4} animation="sway" duration={6.4} />
          </div>

          <div className="section-header">
            <span className="eyebrow" data-reveal>
              {letter.eyebrow}
            </span>
            <h2 className="section-title" data-reveal>
              {letter.heading}
            </h2>
            {!showLetterSheet && (
              <p className="section-description" data-reveal>
                {letter.tapPrompt}
              </p>
            )}
          </div>

          <div className="header-flank is-right">
            <CuteCharm name="kitten-moon" size={98} rotation={5} animation="float" duration={6.8} flip />
          </div>
        </div>

        {/* Interactive 3D Envelope */}
        {!showLetterSheet && (
          <div className="envelope-stage" data-reveal>
            <button
              type="button"
              className={`envelope-button ${envelopeOpen ? 'is-open' : ''}`}
              onClick={handleOpen}
              aria-label="Open birthday letter envelope"
            >
              <div className="envelope-back" />
              <div className="envelope-paper-peek">
                <span>For {birthdayContent.recipientName}</span>
              </div>
              <div className="envelope-front" />
              <div className="envelope-bottom-flap" />
              <div className="envelope-top-flap" />
              <div className="envelope-seal" aria-hidden="true">
                <Heart size={22} fill="currentColor" strokeWidth={1.2} />
              </div>
              <span className="envelope-label-tag">{letter.envelopeLabel}</span>
            </button>

            <button
              type="button"
              className="btn-ghost"
              style={{ marginTop: '2rem' }}
              onClick={handleOpen}
            >
              <MailOpen size={15} />
              <span>Open Letter</span>
            </button>
          </div>
        )}

        {/* Revealed Handwritten Stationery Letter */}
        {showLetterSheet && (
          <article className="letter-sheet" aria-label="Personal birthday letter">
            {/* Decorative Stationery Background Layer */}
            <div className="letter-decor" aria-hidden="true">
              {/* Four ornamental corner flourishes */}
              {['tl', 'tr', 'bl', 'br'].map((corner) => (
                <svg
                  key={corner}
                  className={`letter-corner letter-corner-${corner}`}
                  viewBox="0 0 96 96"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8 78V26C8 16.059 16.059 8 26 8H78"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M16 64V28C16 21.373 21.373 16 28 16H64"
                    stroke="currentColor"
                    strokeWidth="0.7"
                    strokeDasharray="2 3"
                    opacity="0.65"
                  />
                  <path
                    d="M22 22C29 22 33 17 35 12C33 17 29 22 22 22ZM22 22C22 29 17 33 12 35"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                  <path
                    d="M22 15.5L23.6 20.4L28.5 22L23.6 23.6L22 28.5L20.4 23.6L15.5 22L20.4 20.4L22 15.5Z"
                    fill="currentColor"
                    opacity="0.55"
                  />
                  <circle cx="46" cy="12" r="1.4" fill="currentColor" opacity="0.45" />
                  <circle cx="12" cy="46" r="1.4" fill="currentColor" opacity="0.45" />
                </svg>
              ))}

              {/* Subtle celestial moon & stars watermark behind text */}
              <svg
                className="letter-watermark"
                viewBox="0 0 420 420"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <mask id="letter-moon-mask">
                    <rect width="420" height="420" fill="white" />
                    <circle cx="248" cy="182" r="70" fill="black" />
                  </mask>
                </defs>
                <circle cx="210" cy="210" r="168" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 7" opacity="0.55" />
                <circle cx="210" cy="210" r="132" stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
                <circle
                  cx="206"
                  cy="210"
                  r="86"
                  fill="currentColor"
                  fillOpacity="0.42"
                  mask="url(#letter-moon-mask)"
                />
                {/* Constellation dots & lines */}
                <path
                  d="M262 146L294 122L326 144M276 196L318 186L334 218"
                  stroke="currentColor"
                  strokeWidth="0.7"
                  opacity="0.55"
                />
                <circle cx="262" cy="146" r="2.2" fill="currentColor" />
                <circle cx="294" cy="122" r="2.8" fill="currentColor" />
                <circle cx="326" cy="144" r="2" fill="currentColor" />
                <circle cx="276" cy="196" r="2" fill="currentColor" />
                <circle cx="318" cy="186" r="2.6" fill="currentColor" />
                <circle cx="334" cy="218" r="1.9" fill="currentColor" />
                <path
                  d="M250 176L252.5 183.5L260 186L252.5 188.5L250 196L247.5 188.5L240 186L247.5 183.5L250 176Z"
                  fill="currentColor"
                />
                <path
                  d="M110 292L112 297.5L117.5 299.5L112 301.5L110 307L108 301.5L102.5 299.5L108 297.5L110 292Z"
                  fill="currentColor"
                  opacity="0.75"
                />
              </svg>

              {/* Soft scattered star specks along the paper margins */}
              <span className="letter-spark spark-1" />
              <span className="letter-spark spark-2" />
              <span className="letter-spark spark-3" />
              <span className="letter-spark spark-4" />
              <span className="letter-spark spark-5" />
              <span className="letter-spark spark-6" />
            </div>

            <div className="letter-content">
              <div className="letter-header-row">
                <div className="letter-date">{letter.dateLine}</div>
                <div className="letter-header-emblem" aria-hidden="true">
                  <Heart size={13} fill="currentColor" strokeWidth={1.2} />
                </div>
              </div>
              <h3 className="letter-greeting">{letter.greeting}</h3>

              <div className="letter-body">
                {letter.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>
                    {paragraph.split(/(\*\*.*?\*\*)/g).map((part, partIdx) =>
                      part.startsWith('**') && part.endsWith('**') ? (
                        <strong key={partIdx}>{part.slice(2, -2)}</strong>
                      ) : (
                        part
                      )
                    )}
                  </p>
                ))}
              </div>

              <div className="letter-bottom-row">
                <div>
                  <div className="letter-closing">{letter.closing}</div>
                  <div className="letter-signature">{letter.signature}</div>
                </div>

                {attachedPhoto ? (
                  <div className="letter-photo-inset">
                    <img src={attachedPhoto} alt={letter.attachedPhotoCaption} loading="lazy" />
                    <span>{letter.attachedPhotoCaption}</span>
                  </div>
                ) : (
                  <div className="letter-photo-inset">
                    <div
                      className="photo-placeholder"
                      style={{ aspectRatio: '1 / 1', borderRadius: '3px', padding: '0.6rem' }}
                    >
                      <ImageIcon size={20} strokeWidth={1.4} />
                      <span className="photo-placeholder-hint" style={{ fontSize: '0.6rem' }}>
                        Optional photo
                      </span>
                    </div>
                    <span>{letter.attachedPhotoCaption}</span>
                  </div>
                )}
              </div>

              <div style={{ textAlign: 'center', marginTop: '2.2rem' }}>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={handleClose}
                  style={{
                    color: '#102B55',
                    borderColor: 'rgba(36, 85, 138, 0.3)',
                    background: 'rgba(131, 184, 232, 0.22)',
                  }}
                >
                  <RotateCcw size={14} />
                  <span>{letter.closeLabel}</span>
                </button>
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
