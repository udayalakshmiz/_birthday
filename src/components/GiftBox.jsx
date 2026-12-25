import { useEffect, useRef, useState } from 'react';
import { Gift, Heart, Image as ImageIcon, RotateCcw, Sparkles } from 'lucide-react';
import GiftScene from '../scenes/GiftScene';
import PhotoSticker from './PhotoSticker';
import CuteCharm from './CuteCharm';
import { birthdayContent } from '../data/birthdayContent';
import { getStickerById } from '../data/stickers';
import { resolvePhoto } from '../hooks/useAssetLoader';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

/**
 * GiftBox (Section 8: One Last Surprise — Interactive 3D Gift Box)
 * Clicking the midnight-blue gift box animates it wobbling & opening,
 * bursts glowing icy-blue/silver/champagne particles on a local canvas,
 * and unveils the final heartfelt birthday message.
 */
export default function GiftBox({ reducedMotion }) {
  const sectionRef = useRef(null);
  const burstCanvasRef = useRef(null);
  const [isWobbling, setIsWobbling] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showReveal, setShowReveal] = useState(false);

  useScrollAnimation(sectionRef, reducedMotion);

  const gift = birthdayContent.giftBox;
  const featuredPhoto = resolvePhoto(gift.featuredPhotoFile);

  // Subtle celebratory burst of glowing blue, silver & champagne particles
  const launchParticleBurst = () => {
    if (reducedMotion) return;
    const canvas = burstCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.offsetWidth || 680;
    const height = canvas.offsetHeight || 560;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = ['#F5F8FF', '#DCEBFA', '#83B8E8', '#E8D8BC', '#B9CAE0'];
    const count = window.innerWidth < 640 ? 48 : 88;
    const originX = width / 2;
    const originY = height / 2 + 10;

    const particles = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6.5 + 2.2;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (Math.random() * 4.5 + 2),
        size: Math.random() * 4.2 + 1.8,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 1,
        gravity: 0.08 + Math.random() * 0.05,
        life: 0.008 + Math.random() * 0.009,
        shape: Math.random() > 0.45 ? 'circle' : 'star',
      };
    });

    let raf;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      for (const p of particles) {
        if (p.alpha <= 0.01) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.99;
        p.alpha -= p.life;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 12;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.y * 0.04);
          ctx.fillRect(-p.size, -p.size / 3, p.size * 2, p.size / 1.5);
          ctx.fillRect(-p.size / 3, -p.size, p.size / 1.5, p.size * 2);
        }
        ctx.restore();
      }

      if (alive) {
        raf = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  };

  useEffect(() => {
    if (isOpen) {
      return launchParticleBurst();
    }
    return undefined;
  }, [isOpen]);

  const handleOpenGift = () => {
    if (isOpen || isWobbling) return;

    if (reducedMotion) {
      setIsOpen(true);
      setShowReveal(true);
      return;
    }

    setIsWobbling(true);
    setTimeout(() => {
      setIsWobbling(false);
      setIsOpen(true);
      setTimeout(() => setShowReveal(true), 580);
    }, 520);
  };

  const handleReplay = () => {
    setShowReveal(false);
    setIsOpen(false);
    setIsWobbling(false);
  };

  return (
    <section id="surprise" ref={sectionRef} className="section gift-section">
      {/* Decorative couple stickers celebrating the finale */}
      <div
        className="floating-sticker-slot hide-mobile"
        style={{ top: '18%', left: '6%' }}
      >
        <PhotoSticker sticker={getStickerById('us-5')} size={134} rotation={-7} />
      </div>
      <div
        className="floating-sticker-slot hide-mobile"
        style={{ top: '22%', right: '6%' }}
      >
        <PhotoSticker sticker={getStickerById('us-1')} size={128} rotation={8} />
      </div>

      {/* Cute cuddling penguins & moon kitten celebrating the gift reveal */}
      <div
        className="cute-charm-slot hide-mobile"
        style={{ bottom: '16%', left: '8%' }}
      >
        <CuteCharm name="penguin-couple" size={106} rotation={-4} animation="float" duration={6.4} />
      </div>
      <div
        className="cute-charm-slot hide-mobile"
        style={{ bottom: '16%', right: '8%' }}
      >
        <CuteCharm name="kitten-moon" size={98} rotation={5} animation="sway" duration={6.8} delay={0.5} />
      </div>

      <div className="container">
        <div className="gift-stage-wrapper">
          <div className="section-header-decorated" style={{ marginBottom: '1.5rem' }}>
            <div className="header-flank is-left">
              <CuteCharm name="penguin-heart" size={92} rotation={-5} animation="bob" duration={5.8} />
            </div>

            <div className="section-header">
              <span className="eyebrow" data-reveal>
                <Gift size={13} />
                {gift.eyebrow}
              </span>
              <h2 className="section-title" data-reveal>
                {gift.heading}
              </h2>
              {!isOpen && (
                <p className="section-description" data-reveal>
                  {gift.tapPrompt}
                </p>
              )}
            </div>

            <div className="header-flank is-right">
              <CuteCharm name="kitten-wave" size={90} rotation={5} animation="sway" duration={6.0} flip />
            </div>
          </div>

          <div style={{ position: 'relative' }} data-reveal>
            <canvas ref={burstCanvasRef} className="gift-burst-canvas" aria-hidden="true" />
            <GiftScene
              isOpen={isOpen}
              isWobbling={isWobbling}
              onOpen={handleOpenGift}
              reducedMotion={reducedMotion}
            />
          </div>

          {!isOpen && (
            <div data-reveal>
              <button type="button" className="btn-primary" onClick={handleOpenGift}>
                <Sparkles size={17} />
                <span>{isWobbling ? gift.openingLabel : 'Unwrap Your Gift'}</span>
              </button>
            </div>
          )}

          {showReveal && (
            <div className="final-reveal-card" role="region" aria-label="Final birthday surprise">
              {/* 4 Corner Stickers in Exact Requested Sequence */}
              <div className="reveal-corner-sticker corner-tl">
                <PhotoSticker sticker={getStickerById('us-6')} size={118} rotation={-8} />
              </div>
              <div className="reveal-corner-sticker corner-tr">
                <PhotoSticker sticker={getStickerById('her-4')} size={112} rotation={9} />
              </div>
              <div className="reveal-corner-sticker corner-bl">
                <PhotoSticker sticker={getStickerById('her-2')} size={114} rotation={-7} />
              </div>
              <div className="reveal-corner-sticker corner-br">
                <PhotoSticker sticker={getStickerById('single-2')} size={118} rotation={8} />
              </div>

              <div className="final-heart-glow" aria-hidden="true">
                <Heart size={36} fill="currentColor" strokeWidth={1.1} />
              </div>

              <span className="eyebrow">{gift.revealEyebrow}</span>
              <h3 className="final-reveal-heading">{gift.revealHeading}</h3>
              <p className="final-reveal-message">{gift.finalMessage}</p>

              <div className="final-memory-frame">
                {featuredPhoto ? (
                  <img src={featuredPhoto} alt={gift.featuredPhotoCaption} loading="lazy" />
                ) : (
                  <div
                    className="photo-placeholder"
                    style={{ aspectRatio: '1 / 1', borderRadius: '3px' }}
                  >
                    <ImageIcon size={26} strokeWidth={1.3} />
                    <span className="photo-placeholder-title">Your Favourite Photo</span>
                    <span className="photo-placeholder-hint">
                      Set featuredPhotoFile in birthdayContent.js
                    </span>
                  </div>
                )}
                <div className="final-memory-frame-caption">
                  {gift.featuredPhotoCaption}
                </div>
              </div>

              <button type="button" className="btn-ghost" onClick={handleReplay}>
                <RotateCcw size={15} />
                <span>{gift.replayLabel}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
