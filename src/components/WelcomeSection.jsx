import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronDown, Sparkles } from 'lucide-react';
import WelcomeScene from '../scenes/WelcomeScene';
import PhotoSticker from './PhotoSticker';
import CuteCharm from './CuteCharm';
import { birthdayContent } from '../data/birthdayContent';
import { getStickerById } from '../data/stickers';

/**
 * WelcomeSection (Section 1: The Magical Entrance)
 * Full-screen midnight-blue universe with floating glass heart,
 * sequential text reveal, and cinematic transition into Chapter 21.
 */
export default function WelcomeSection({ reducedMotion, onEnterSurprise }) {
  const sectionRef = useRef(null);
  const [isEntering, setIsEntering] = useState(false);

  const { firstLine, secondLine, ctaLabel, hintText } = birthdayContent.entrance;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const lines = el.querySelectorAll('[data-welcome-reveal]');
    if (reducedMotion) {
      gsap.set(lines, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.35,
          delay: 0.35,
          ease: 'power3.out',
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleEnterClick = () => {
    if (isEntering) return;
    setIsEntering(true);

    const delay = reducedMotion ? 120 : 800;
    setTimeout(() => {
      onEnterSurprise?.();
      setTimeout(() => setIsEntering(false), 600);
    }, delay);
  };

  return (
    <section id="welcome" ref={sectionRef} className="welcome-section">
      {/* Subtle decorative ambient light orbs */}
      <div
        className="ambient-orb"
        style={{
          width: '420px',
          height: '420px',
          top: '12%',
          left: '-8%',
          background: 'rgba(36, 85, 138, 0.28)',
        }}
        aria-hidden="true"
      />
      <div
        className="ambient-orb"
        style={{
          width: '360px',
          height: '360px',
          bottom: '8%',
          right: '-6%',
          background: 'rgba(131, 184, 232, 0.16)',
        }}
        aria-hidden="true"
      />

      {/* Playful real photo stickers peeking near the entrance corners */}
      <div
        className="floating-sticker-slot hide-mobile"
        style={{ bottom: '12%', left: '6%' }}
      >
        <PhotoSticker sticker={getStickerById('us-2')} size={128} rotation={-8} />
      </div>
      <div
        className="floating-sticker-slot hide-mobile"
        style={{ top: '20%', right: '7%' }}
      >
        <PhotoSticker sticker={getStickerById('single-3')} size={116} rotation={9} />
      </div>

      {/* Cute penguin & sleepy moon kitten floating softly in open sky space */}
      <div
        className="cute-charm-slot hide-mobile"
        style={{ top: '22%', left: '8%' }}
      >
        <CuteCharm name="kitten-moon" size={104} rotation={-6} animation="float" duration={6.8} />
      </div>
      <div
        className="cute-charm-slot hide-mobile"
        style={{ bottom: '12%', right: '8%' }}
      >
        <CuteCharm name="penguin-heart" size={96} rotation={5} animation="bob" duration={5.6} delay={0.5} />
      </div>

      <div className="container">
        <WelcomeScene isExpanding={isEntering} reducedMotion={reducedMotion} />

        <div className="welcome-copy">
          <p className="welcome-line-1" data-welcome-reveal>
            {firstLine}
          </p>
          <h1 className="welcome-line-2" data-welcome-reveal>
            {secondLine}
          </h1>

          <div data-welcome-reveal>
            <button
              type="button"
              className="btn-primary"
              onClick={handleEnterClick}
            >
              <Sparkles size={17} strokeWidth={1.8} />
              <span>{ctaLabel}</span>
            </button>
            <p className="welcome-hint">{hintText}</p>

            <button
              type="button"
              className="welcome-scroll-cue"
              onClick={() => onEnterSurprise?.()}
              aria-label="Scroll down to Nithinu's Bday"
            >
              <span>Scroll Down</span>
              <ChevronDown size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
