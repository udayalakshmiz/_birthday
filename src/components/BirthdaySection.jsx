import { useRef } from 'react';
import { CalendarDays } from 'lucide-react';
import BirthdayScene from '../scenes/BirthdayScene';
import PhotoSticker from './PhotoSticker';
import CuteCharm from './CuteCharm';
import { birthdayContent } from '../data/birthdayContent';
import { getStickerById } from '../data/stickers';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

/**
 * BirthdaySection (Section 2: Welcome to Chapter 21)
 * Monumental metallic silver & icy-blue 3D number "21" paired with
 * personalised birthday greeting.
 */
export default function BirthdaySection({ reducedMotion }) {
  const sectionRef = useRef(null);
  useScrollAnimation(sectionRef, reducedMotion, { stagger: 0.14 });

  const { eyebrow, heading, message, subtitlePrefix, subtitleSuffix } =
    birthdayContent.birthdayIntro;

  return (
    <section id="birthday" ref={sectionRef} className="section birthday-section">
      {/* Decorative couple & solo stickers floating gently on opposite sides */}
      <div
        className="floating-sticker-slot hide-mobile"
        style={{ top: '20%', right: '6%' }}
      >
        <PhotoSticker sticker={getStickerById('single-1')} size={128} rotation={8} />
      </div>
      <div
        className="floating-sticker-slot hide-mobile"
        style={{ bottom: '16%', left: '6%' }}
      >
        <PhotoSticker sticker={getStickerById('us-4')} size={126} rotation={-7} />
      </div>

      {/* Cute waving kitten & cuddling penguin pair filling side space */}
      <div
        className="cute-charm-slot hide-mobile"
        style={{ top: '18%', left: '9%' }}
      >
        <CuteCharm name="kitten-wave" size={94} rotation={-5} animation="sway" duration={6.1} />
      </div>
      <div
        className="cute-charm-slot hide-mobile"
        style={{ bottom: '14%', right: '8%' }}
      >
        <CuteCharm name="penguin-couple" size={112} rotation={4} animation="float" duration={6.5} delay={0.4} />
      </div>

      <div className="container">
        <div className="birthday-content">
          <div data-reveal>
            <span className="eyebrow">
              <CalendarDays size={13} />
              {eyebrow}
            </span>
          </div>

          <div data-reveal>
            <BirthdayScene variant="hero" reducedMotion={reducedMotion} />
          </div>

          <h2 className="birthday-main-heading" data-reveal>
            {heading}
          </h2>

          <p className="birthday-subtitle-name" data-reveal>
            {subtitlePrefix} {birthdayContent.recipientName} {subtitleSuffix}
          </p>

          <p className="birthday-message-copy" data-reveal>
            {message}
          </p>
        </div>
      </div>
    </section>
  );
}
