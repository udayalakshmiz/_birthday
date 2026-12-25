/**
 * AmbientBalloons
 * Subtle, softly glowing midnight-blue balloons drifting slowly upward
 * across the background of the whole birthday universe.
 * Automatically hidden when the user enables Reduced Motion.
 */
const BALLOON_SPECS = [
  { id: 'ab-1', left: '4%', size: 42, duration: 28, delay: 0, tone: 'ice', blur: 0.4, opacity: 0.24 },
  { id: 'ab-2', left: '16%', size: 32, duration: 34, delay: -9, tone: 'pearl', blur: 0.8, opacity: 0.18 },
  { id: 'ab-3', left: '84%', size: 44, duration: 31, delay: -5, tone: 'royal', blur: 0.3, opacity: 0.25 },
  { id: 'ab-4', left: '94%', size: 34, duration: 36, delay: -14, tone: 'silver', blur: 0.7, opacity: 0.2 },
  { id: 'ab-5', left: '34%', size: 28, duration: 40, delay: -19, tone: 'ice', blur: 1.1, opacity: 0.15 },
  { id: 'ab-6', left: '68%', size: 30, duration: 38, delay: -24, tone: 'pearl', blur: 1.0, opacity: 0.16 },
];

export default function AmbientBalloons({ reducedMotion }) {
  if (reducedMotion) return null;

  return (
    <div className="ambient-balloons" aria-hidden="true">
      {BALLOON_SPECS.map((b) => (
        <div
          key={b.id}
          className={`ambient-balloon tone-${b.tone}`}
          style={{
            left: b.left,
            width: `${b.size}px`,
            height: `${Math.round(b.size * 1.24)}px`,
            '--balloon-op': b.opacity,
            filter: b.blur ? `blur(${b.blur}px)` : undefined,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        >
          <span className="ambient-balloon-string" />
        </div>
      ))}
    </div>
  );
}

