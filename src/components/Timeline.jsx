import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Image as ImageIcon } from 'lucide-react';
import PhotoSticker from './PhotoSticker';
import CuteCharm from './CuteCharm';
import { birthdayContent } from '../data/birthdayContent';
import { timelineMoments } from '../data/memories';
import { getStickerById } from '../data/stickers';
import { resolvePhoto } from '../hooks/useAssetLoader';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_COMPANIONS = [
  // Opposite Card 1 (left card → 2 stickers in empty RIGHT space)
  {
    items: [
      { name: 'penguin-couple', size: 158, rotation: -3, animation: 'sway', duration: 6.4 },
      { name: 'kitten-wave', size: 122, rotation: 6, animation: 'bob', duration: 5.7, flip: true },
    ],
  },
  // Opposite Card 2 (right card → 2 stickers in empty LEFT space)
  {
    items: [
      { name: 'kitten-moon', size: 152, rotation: -5, animation: 'float', duration: 6.9 },
      { name: 'penguin-heart', size: 132, rotation: 4, animation: 'bob', duration: 5.6, delay: 0.3 },
    ],
  },
  // Opposite Card 3 (left card → 2 stickers in empty RIGHT space)
  {
    items: [
      { name: 'kitten-wave', size: 134, rotation: -4, animation: 'sway', duration: 6.0 },
      { name: 'penguin-heart', size: 140, rotation: 5, animation: 'bob', duration: 5.8, flip: true },
    ],
  },
  // Opposite Card 4 (right card → 2 stickers in empty LEFT space)
  {
    items: [
      { name: 'penguin-couple', size: 160, rotation: -3, animation: 'sway', duration: 6.6 },
      { name: 'kitten-moon', size: 136, rotation: 5, animation: 'float', duration: 6.7, flip: true },
    ],
  },
];

/**
 * Timeline (Section 5: Our Little Timeline)
 * Glowing vertical midnight-blue timeline that illuminates progressively
 * as the visitor scrolls. All entries use editable placeholder content.
 */
export default function Timeline({ reducedMotion }) {
  const sectionRef = useRef(null);
  const progressRef = useRef(null);

  useScrollAnimation(sectionRef, reducedMotion, {
    selector: '[data-reveal], .timeline-card',
    stagger: 0.12,
    y: 34,
  });

  useEffect(() => {
    const section = sectionRef.current;
    const progress = progressRef.current;
    if (!section || !progress) return;

    if (reducedMotion) {
      gsap.set(progress, { scaleY: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section.querySelector('.timeline-wrapper'),
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.5,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="timeline" ref={sectionRef} className="section">
      <div className="container">
        <div className="section-header-decorated">
          <div className="header-flank is-left">
            <CuteCharm name="kitten-wave" size={102} rotation={-5} animation="bob" duration={5.8} />
          </div>

          <div className="section-header">
            <span className="eyebrow" data-reveal>
              {birthdayContent.timeline.eyebrow}
            </span>
            <h2 className="section-title" data-reveal>
              {birthdayContent.timeline.heading}
            </h2>
            <p className="section-description" data-reveal>
              {birthdayContent.timeline.description}
            </p>
          </div>

          <div className="header-flank is-right">
            <CuteCharm name="penguin-heart" size={104} rotation={5} animation="bob" duration={5.6} flip />
          </div>
        </div>

        <div className="timeline-wrapper">
          <div className="timeline-track" aria-hidden="true">
            <div ref={progressRef} className="timeline-track-progress" />
          </div>

          <div className="timeline-list">
            {timelineMoments.map((moment, index) => {
              const side = index % 2 === 0 ? 'is-left' : 'is-right';
              const photoSrc = resolvePhoto(moment.fileName);
              const sticker = getStickerById(moment.stickerId);
              const companion = TIMELINE_COMPANIONS[index % TIMELINE_COMPANIONS.length];

              return (
                <div key={moment.id} className={`timeline-item ${side}`}>
                  <span className="timeline-node" aria-hidden="true" />

                  <article className="timeline-card">
                    <div className="timeline-card-media">
                      {photoSrc ? (
                        <div className="timeline-photo-thumb">
                          <img src={photoSrc} alt={moment.title} loading="lazy" />
                        </div>
                      ) : moment.stickerId ? (
                        <PhotoSticker
                          sticker={sticker}
                          size={72}
                          rotation={index % 2 === 0 ? -5 : 5}
                          animation="none"
                        />
                      ) : (
                        <div className="timeline-photo-thumb">
                          <ImageIcon size={20} strokeWidth={1.4} color="#83B8E8" />
                        </div>
                      )}

                      <div>
                        {moment.subtitle && (
                          <span className="timeline-date-pill">{moment.subtitle}</span>
                        )}
                        <h3 className="timeline-card-title">{moment.title}</h3>
                      </div>
                    </div>

                    <p className="timeline-card-caption">{moment.caption}</p>
                  </article>

                  {/* Two cute stickers resting cleanly in the empty opposite half */}
                  {companion && (
                    <div className="timeline-empty-companion" data-reveal>
                      <div className="timeline-companion-cluster">
                        {companion.items.map((item, itemIdx) => (
                          <CuteCharm
                            key={itemIdx}
                            name={item.name}
                            size={item.size}
                            rotation={item.rotation}
                            animation={item.animation}
                            duration={item.duration}
                            delay={item.delay || 0}
                            flip={Boolean(item.flip)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
