import { useState } from 'react';
import penguinHeart from '../assets/doodles/penguin-heart.png';
import penguinCouple from '../assets/doodles/penguin-couple.png';
import kittenWave from '../assets/doodles/kitten-wave.png';
import kittenMoon from '../assets/doodles/kitten-moon.png';

const CHARM_MAP = {
  'penguin-heart': { src: penguinHeart, alt: 'Cute baby penguin holding a glowing blue heart' },
  'penguin-couple': { src: penguinCouple, alt: 'Two cute cuddling penguins in an icy-blue scarf' },
  'kitten-wave': { src: kittenWave, alt: 'Small cute white kitten waving with a blue bow' },
  'kitten-moon': { src: kittenMoon, alt: 'Sleepy cute kitten resting on a blue crescent moon' },
};

/**
 * CuteCharm
 * Decorative floating penguin or kitten illustration placed softly in empty
 * spaces around the website (never inside Our Little Universe).
 * Click/tap to give it a playful bounce!
 */
export default function CuteCharm({
  name = 'penguin-heart',
  size = 94,
  rotation = 0,
  animation = 'float',
  duration = 6.2,
  delay = 0,
  flip = false,
  style = {},
  className = '',
}) {
  const [popped, setPopped] = useState(false);
  const charm = CHARM_MAP[name];
  if (!charm) return null;

  const handlePop = () => {
    setPopped(false);
    requestAnimationFrame(() => setPopped(true));
  };

  return (
    <button
      type="button"
      onClick={handlePop}
      onAnimationEnd={() => setPopped(false)}
      className={`cute-charm sticker-anim-${animation} ${popped ? 'sticker-popped' : ''} ${className}`}
      style={{
        '--sticker-size': `${size}px`,
        '--sticker-rot': `${rotation}deg`,
        '--sticker-dur': `${duration}s`,
        '--sticker-delay': `${delay}s`,
        ...style,
      }}
      aria-label={charm.alt}
      title="Tap me!"
    >
      <span className={flip ? 'cute-charm-flip' : undefined}>
        <img
          src={charm.src}
          alt={charm.alt}
          loading="lazy"
          draggable={false}
        />
      </span>
    </button>
  );
}
