import { useState } from 'react';
import { Scissors } from 'lucide-react';
import { resolveSticker } from '../hooks/useAssetLoader';

/**
 * PhotoSticker
 * Reusable component for displaying custom transparent PNG cutout stickers
 * made from your real photographs.
 *
 * Automatically adds:
 * - Clean white die-cut sticker outline (via layered CSS drop-shadow)
 * - Soft midnight shadow
 * - Gentle floating animation
 * - Playful bounce pop when clicked or tapped
 *
 * While no PNG file is uploaded yet, shows a neat frosted die-cut sticker
 * placeholder badge (never fake people or unrelated cartoons).
 */
export default function PhotoSticker({
  sticker,
  size,
  rotation,
  animation,
  className = '',
  style = {},
}) {
  const [popped, setPopped] = useState(false);

  if (!sticker) return null;

  const imgSrc = resolveSticker(sticker.fileName);
  const finalSize = size ?? sticker.size ?? 128;
  const finalRotation = rotation ?? sticker.rotation ?? 0;
  const finalAnimation = animation ?? sticker.animation ?? 'float';

  const handlePop = () => {
    setPopped(false);
    // Tiny reset so repeated clicks re-trigger the pop animation cleanly
    requestAnimationFrame(() => setPopped(true));
  };

  return (
    <button
      type="button"
      onClick={handlePop}
      onAnimationEnd={() => setPopped(false)}
      className={`photo-sticker sticker-anim-${finalAnimation} ${popped ? 'sticker-popped' : ''} ${className}`}
      style={{
        '--sticker-size': `${finalSize}px`,
        '--sticker-rot': `${finalRotation}deg`,
        '--sticker-dur': `${sticker.duration ?? 6}s`,
        '--sticker-delay': `${sticker.delay ?? 0}s`,
        ...style,
      }}
      title={`${sticker.label} — Click to bounce`}
      aria-label={sticker.alt || sticker.label}
    >
      {imgSrc ? (
        <img
          src={imgSrc}
          alt={sticker.alt || sticker.label}
          className="photo-sticker-img"
          loading="lazy"
          draggable={false}
        />
      ) : (
        <div className="photo-sticker-placeholder">
          <div className="photo-sticker-inner">
            <Scissors size={18} strokeWidth={1.6} />
            <span className="photo-sticker-label">{sticker.label}</span>
            <span className="photo-sticker-sub">PNG cutout slot</span>
          </div>
        </div>
      )}
    </button>
  );
}
