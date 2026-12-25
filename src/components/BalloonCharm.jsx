import { useId, useState } from 'react';

/**
 * Color palettes strictly following our dreamy midnight-blue, icy-blue,
 * cloud-white, and subtle champagne-silver aesthetic.
 */
const TONE_PALETTES = {
  ice: {
    highlight: '#F7FBFF',
    mid: '#8EC2EE',
    deep: '#2C6AA6',
    rim: '#DCEBFA',
    knot: '#3A79B8',
  },
  royal: {
    highlight: '#B7D7F6',
    mid: '#2E629C',
    deep: '#0E264F',
    rim: '#83B8E8',
    knot: '#1A4278',
  },
  pearl: {
    highlight: '#FFFFFF',
    mid: '#DCEBFA',
    deep: '#8BAED3',
    rim: '#F5F8FF',
    knot: '#9AB8D8',
  },
  silver: {
    highlight: '#FFFDF7',
    mid: '#E8D8BC',
    deep: '#9B9488',
    rim: '#F5F1E8',
    knot: '#B2A898',
  },
};

function OvalBalloon({ id, cx, cy, rx, ry, rot = 0, tone = 'ice', stringPath }) {
  const p = TONE_PALETTES[tone] || TONE_PALETTES.ice;
  const gradId = `${id}-grad`;
  const sheenId = `${id}-sheen`;

  return (
    <g transform={rot ? `rotate(${rot} ${cx} ${cy})` : undefined}>
      <defs>
        <radialGradient id={gradId} cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor={p.highlight} stopOpacity="0.98" />
          <stop offset="46%" stopColor={p.mid} stopOpacity="0.94" />
          <stop offset="100%" stopColor={p.deep} stopOpacity="0.96" />
        </radialGradient>
        <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {stringPath && (
        <path
          d={stringPath}
          stroke="rgba(220, 235, 250, 0.65)"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      )}

      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        fill={`url(#${gradId})`}
        stroke={p.rim}
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />

      <ellipse
        cx={cx - rx * 0.34}
        cy={cy - ry * 0.32}
        rx={rx * 0.22}
        ry={ry * 0.34}
        transform={`rotate(-28 ${cx - rx * 0.34} ${cy - ry * 0.32})`}
        fill={`url(#${sheenId})`}
      />
      <circle
        cx={cx - rx * 0.16}
        cy={cy - ry * 0.56}
        r={Math.max(1.8, rx * 0.08)}
        fill="#FFFFFF"
        fillOpacity="0.75"
      />

      <path
        d={`M${cx - 3.6} ${cy + ry + 3.2} L${cx} ${cy + ry - 1.2} L${cx + 3.6} ${cy + ry + 3.2} Z`}
        fill={p.knot}
      />
    </g>
  );
}

function HeartBalloon({ id, tone = 'ice' }) {
  const p = TONE_PALETTES[tone] || TONE_PALETTES.ice;
  const gradId = `${id}-heart`;
  return (
    <g>
      <defs>
        <radialGradient id={gradId} cx="32%" cy="28%" r="74%">
          <stop offset="0%" stopColor={p.highlight} stopOpacity="0.98" />
          <stop offset="50%" stopColor={p.mid} stopOpacity="0.94" />
          <stop offset="100%" stopColor={p.deep} stopOpacity="0.96" />
        </radialGradient>
      </defs>

      <path
        d="M50 86 C48 102 58 110 50 124 C44 134 52 142 49 150"
        stroke="rgba(220, 235, 250, 0.7)"
        strokeWidth="1.35"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M50 82 C20 62 12 42 18 28 C23 15 38 14 48 25 L50 28 L52 25 C62 14 77 15 82 28 C88 42 80 62 50 82 Z"
        fill={`url(#${gradId})`}
        stroke={p.rim}
        strokeOpacity="0.52"
        strokeWidth="1"
      />
      <ellipse
        cx="31"
        cy="34"
        rx="6"
        ry="10"
        transform="rotate(-26 31 34)"
        fill="#FFFFFF"
        fillOpacity="0.62"
      />
      <path d="M46.5 85.5 L50 80.5 L53.5 85.5 Z" fill={p.knot} />
      <path
        d="M78 16 L79.4 20.4 L83.8 21.8 L79.4 23.2 L78 27.6 L76.6 23.2 L72.2 21.8 L76.6 20.4 Z"
        fill="#F5F8FF"
        opacity="0.88"
      />
    </g>
  );
}

/**
 * BalloonCharm
 * Crisp, glossy metallic 3D birthday balloons rendered in pure SVG so they
 * stay razor-sharp at any resolution. Click/tap to bounce!
 *
 * Variants: 'bouquet' | 'duo' | 'heart' | 'single'
 */
export default function BalloonCharm({
  variant = 'bouquet',
  tone = 'ice',
  size = 86,
  rotation = 0,
  animation = 'float',
  duration = 6.4,
  delay = 0,
  className = '',
  style = {},
}) {
  const uid = useId().replace(/:/g, '');
  const [popped, setPopped] = useState(false);

  const handlePop = () => {
    setPopped(false);
    requestAnimationFrame(() => setPopped(true));
  };

  return (
    <button
      type="button"
      onClick={handlePop}
      onAnimationEnd={() => setPopped(false)}
      className={`balloon-charm sticker-anim-${animation} ${popped ? 'sticker-popped' : ''} ${className}`}
      style={{
        '--sticker-size': `${size}px`,
        '--sticker-rot': `${rotation}deg`,
        '--sticker-dur': `${duration}s`,
        '--sticker-delay': `${delay}s`,
        ...style,
      }}
      aria-label="Floating birthday balloon decoration"
      title="Tap me!"
    >
      {variant === 'bouquet' && (
        <svg viewBox="0 0 128 176" fill="none" aria-hidden="true">
          <path d="M22 24L23.5 28.5L28 30L23.5 31.5L22 36L20.5 31.5L16 30L20.5 28.5Z" fill="#F5F8FF" opacity="0.85" />
          <path d="M108 38L109.2 41.8L113 43L109.2 44.2L108 48L106.8 44.2L103 43L106.8 41.8Z" fill="#E8D8BC" opacity="0.9" />

          <OvalBalloon
            id={`${uid}-b1`}
            cx={34}
            cy={64}
            rx={22}
            ry={28}
            rot={-16}
            tone="royal"
            stringPath="M38 94 C44 114 58 124 64 148 C65 156 59 164 62 172"
          />
          <OvalBalloon
            id={`${uid}-b2`}
            cx={94}
            cy={68}
            rx={21}
            ry={27}
            rot={16}
            tone="silver"
            stringPath="M90 98 C82 116 70 126 64 148 C63 156 70 163 66 172"
          />
          <OvalBalloon
            id={`${uid}-b3`}
            cx={64}
            cy={48}
            rx={26}
            ry={33}
            tone="ice"
            stringPath="M64 83 C61 108 68 128 64 148 C62 158 67 166 64 174"
          />
          <path
            d="M57 148 C53 144 52 152 64 149 C76 152 75 144 71 148 Z"
            fill="#DCEBFA"
            opacity="0.9"
          />
          <circle cx="64" cy="149" r="2.6" fill="#F5F8FF" />
        </svg>
      )}

      {variant === 'duo' && (
        <svg viewBox="0 0 112 162" fill="none" aria-hidden="true">
          <path d="M90 18L91.2 21.8L95 23L91.2 24.2L90 28L88.8 24.2L85 23L88.8 21.8Z" fill="#F5F8FF" opacity="0.85" />
          <OvalBalloon
            id={`${uid}-d1`}
            cx={36}
            cy={56}
            rx={23}
            ry={30}
            rot={-11}
            tone="pearl"
            stringPath="M38 89 C42 112 52 126 56 156"
          />
          <OvalBalloon
            id={`${uid}-d2`}
            cx={74}
            cy={46}
            rx={24}
            ry={31}
            rot={10}
            tone={tone}
            stringPath="M72 80 C68 106 58 126 56 156"
          />
        </svg>
      )}

      {variant === 'heart' && (
        <svg viewBox="0 0 100 156" fill="none" aria-hidden="true">
          <HeartBalloon id={`${uid}-h`} tone={tone} />
        </svg>
      )}

      {variant === 'single' && (
        <svg viewBox="0 0 88 150" fill="none" aria-hidden="true">
          <OvalBalloon
            id={`${uid}-s`}
            cx={44}
            cy={46}
            rx={28}
            ry={36}
            tone={tone}
            stringPath="M44 85 C39 102 52 112 43 128 C38 136 47 142 44 148"
          />
        </svg>
      )}
    </button>
  );
}

