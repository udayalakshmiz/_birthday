import { useRef } from 'react';
import { Compass, Sparkles, Star } from 'lucide-react';
import BirthdayScene from '../scenes/BirthdayScene';
import PhotoSticker from './PhotoSticker';
import CuteCharm from './CuteCharm';
import { birthdayContent } from '../data/birthdayContent';
import { getStickerById } from '../data/stickers';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const iconMap = {
  compass: Compass,
  sparkles: Sparkles,
  star: Star,
};

/**
 * Chapter21 (Section 6: His New Journey)
 * Celebrates the beginning of his 21st year with a second metallic silver
 * 3D "21" scene and heartfelt wishes for the road ahead.
 */
export default function Chapter21({ reducedMotion }) {
  const sectionRef = useRef(null);
  useScrollAnimation(sectionRef, reducedMotion, {
    selector: '[data-reveal], .wish-card',
    stagger: 0.12,
  });

  const { eyebrow, heading, message, wishes } = birthdayContent.chapter21;

  return (
    <section id="chapter-21" ref={sectionRef} className="section chapter21-section">
      {/* Matching sunglasses duo stickers accenting the Chapter 21 journey */}
      <div
        className="floating-sticker-slot hide-mobile"
        style={{ top: '18%', left: '6%' }}
      >
        <PhotoSticker sticker={getStickerById('single-3')} size={120} rotation={-8} />
      </div>
      <div
        className="floating-sticker-slot hide-mobile"
        style={{ bottom: '18%', right: '6%' }}
      >
        <PhotoSticker sticker={getStickerById('her-1')} size={120} rotation={7} />
      </div>

      {/* Cute cuddling penguins & sleepy moon kitten floating in open space */}
      <div
        className="cute-charm-slot hide-mobile"
        style={{ top: '14%', right: '7%' }}
      >
        <CuteCharm name="kitten-moon" size={96} rotation={6} animation="float" duration={6.6} />
      </div>
      <div
        className="cute-charm-slot hide-mobile"
        style={{ bottom: '18%', left: '7%' }}
      >
        <CuteCharm name="penguin-couple" size={108} rotation={-4} animation="sway" duration={6.2} delay={0.5} />
      </div>

      <div className="container">
        <div data-reveal>
          <span className="eyebrow">{eyebrow}</span>
        </div>

        <div data-reveal>
          <BirthdayScene variant="journey" reducedMotion={reducedMotion} />
        </div>

        <h2 className="section-title" data-reveal>
          {heading}
        </h2>

        <p className="birthday-message-copy" data-reveal>
          {message}
        </p>

        <div className="wishes-grid">
          {wishes.map((wish) => {
            const Icon = iconMap[wish.icon] || Star;
            return (
              <div key={wish.title} className="wish-card">
                <div className="wish-icon-wrap" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.6} />
                </div>
                <h3>{wish.title}</h3>
                <p>{wish.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
