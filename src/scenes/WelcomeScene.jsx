import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { splineScenes } from '../data/splineScenes';

// Lazy-load the Spline runtime ONLY when a real scene URL is provided
const Spline = lazy(() => import('@splinetool/react-spline'));

/**
 * WelcomeScene (Section 1)
 * Displays the floating translucent glass heart in a midnight-blue galaxy.
 *
 * - Add your Spline `.splinecode` URL inside `src/data/splineScenes.js`
 *   to swap in your custom Spline scene automatically.
 * - While empty or loading, displays an interactive mouse-responsive 3D
 *   translucent glass heart built with layered SVG lighting and 3D orbits.
 */
export default function WelcomeScene({ isExpanding = false, reducedMotion = false }) {
  const stageRef = useRef(null);
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [splineFailed, setSplineFailed] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const sceneUrl = splineScenes.welcome.url?.trim();
  const shouldLoadSpline = Boolean(sceneUrl) && !splineFailed;

  // Gentle mouse/touch parallax tilt for the 3D glass heart
  useEffect(() => {
    if (reducedMotion || shouldLoadSpline) return;

    const handleMove = (event) => {
      const point = event.touches ? event.touches[0] : event;
      if (!point) return;
      const nx = (point.clientX / window.innerWidth - 0.5) * 2;
      const ny = (point.clientY / window.innerHeight - 0.5) * 2;
      setTilt({ x: -ny * 14, y: nx * 18 });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('touchmove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
    };
  }, [reducedMotion, shouldLoadSpline]);

  return (
    <div
      ref={stageRef}
      className={`welcome-scene-container ${isExpanding ? 'is-entering' : ''}`}
      aria-label="Floating translucent midnight-blue glass heart"
    >
      {/* Real Spline Scene (only mounted when URL is configured in splineScenes.js) */}
      {shouldLoadSpline && (
        <div
          className="spline-canvas-wrapper"
          style={{ opacity: splineLoaded ? 1 : 0 }}
        >
          <Suspense fallback={null}>
            <Spline
              scene={sceneUrl}
              onLoad={() => setSplineLoaded(true)}
              onError={() => setSplineFailed(true)}
            />
          </Suspense>
        </div>
      )}

      {/* Interactive CSS/SVG 3D Glass Heart (used immediately & as safe fallback) */}
      {(!shouldLoadSpline || !splineLoaded) && (
        <div
          className="glass-heart-stage"
          style={{
            transform: reducedMotion
              ? 'none'
              : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          {/* Volumetric blue glow halo */}
          <div className="glass-heart-halo" aria-hidden="true" />

          {/* Orbiting silver stardust rings */}
          <div className="heart-orbit heart-orbit-1" aria-hidden="true">
            <span className="heart-orbit-star" />
          </div>
          <div className="heart-orbit heart-orbit-2" aria-hidden="true">
            <span className="heart-orbit-star" style={{ background: '#e8d8bc' }} />
          </div>

          {/* Floating sparkle stars around the heart */}
          <span className="heart-spark" style={{ top: '12%', left: '18%', '--dur': '3.1s', '--delay': '0.2s' }} aria-hidden="true" />
          <span className="heart-spark" style={{ top: '22%', right: '14%', '--dur': '2.6s', '--delay': '0.9s' }} aria-hidden="true" />
          <span className="heart-spark" style={{ bottom: '20%', left: '12%', '--dur': '3.5s', '--delay': '0.5s' }} aria-hidden="true" />
          <span className="heart-spark" style={{ bottom: '16%', right: '20%', '--dur': '2.9s', '--delay': '1.2s' }} aria-hidden="true" />

          {/* Layered translucent 3D glass heart */}
          <div className={`glass-heart-wrap ${isExpanding ? 'is-expanding' : ''}`}>
            <svg
              className="glass-heart-svg"
              viewBox="0 0 240 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Translucent icy-blue glass heart"
            >
              <defs>
                {/* Main translucent glass body */}
                <radialGradient id="glassHeartBody" cx="38%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#F5F8FF" stopOpacity="0.92" />
                  <stop offset="22%" stopColor="#DCEBFA" stopOpacity="0.72" />
                  <stop offset="52%" stopColor="#83B8E8" stopOpacity="0.5" />
                  <stop offset="82%" stopColor="#24558A" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#0D254D" stopOpacity="0.88" />
                </radialGradient>

                {/* Deep rim refraction */}
                <linearGradient id="glassHeartRim" x1="25" y1="20" x2="215" y2="205" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="35%" stopColor="#83B8E8" stopOpacity="0.5" />
                  <stop offset="70%" stopColor="#DCEBFA" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#E8D8BC" stopOpacity="0.65" />
                </linearGradient>

                {/* Inner luminous core */}
                <radialGradient id="heartInnerCore" cx="50%" cy="46%" r="36%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
                  <stop offset="45%" stopColor="#83B8E8" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#24558A" stopOpacity="0" />
                </radialGradient>

                {/* Glossy curved highlight */}
                <linearGradient id="heartHighlight" x1="58" y1="44" x2="108" y2="128" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="55%" stopColor="#DCEBFA" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#83B8E8" stopOpacity="0" />
                </linearGradient>

                {/* Lower faceted glass shadow */}
                <linearGradient id="heartFacet" x1="120" y1="100" x2="195" y2="190" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#83B8E8" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#DCEBFA" stopOpacity="0.42" />
                </linearGradient>

                <filter id="softInnerBlur" x="-15%" y="-15%" width="130%" height="130%">
                  <feGaussianBlur stdDeviation="8" />
                </filter>
              </defs>

              {/* Soft outer bloom */}
              <path
                d="M120 198C120 198 30 142 30 78C30 46 55 24 84 24C102 24 114 34 120 47C126 34 138 24 156 24C185 24 210 46 210 78C210 142 120 198 120 198Z"
                fill="#83B8E8"
                fillOpacity="0.24"
                filter="url(#softInnerBlur)"
              />

              {/* Primary glass heart shell */}
              <path
                d="M120 196C120 196 32 140 32 78C32 47 56 26 84 26C101 26 113 36 120 49C127 36 139 26 156 26C184 26 208 47 208 78C208 140 120 196 120 196Z"
                fill="url(#glassHeartBody)"
                stroke="url(#glassHeartRim)"
                strokeWidth="2.4"
              />

              {/* Inner glowing core */}
              <ellipse cx="120" cy="108" rx="56" ry="52" fill="url(#heartInnerCore)" />

              {/* Right crystalline refraction plane */}
              <path
                d="M120 194C120 194 202 140 205 80C206 60 197 44 185 36C182 88 152 142 120 194Z"
                fill="url(#heartFacet)"
              />

              {/* Primary curved glass specular reflection */}
              <path
                d="M78 44C58 49 48 68 51 89C53 103 61 117 70 127C64 108 62 90 67 74C72 58 84 49 98 46C92 43 85 43 78 44Z"
                fill="url(#heartHighlight)"
              />

              {/* Secondary top-right specular glint */}
              <path
                d="M158 42C171 42 183 49 189 62C182 54 170 49 156 49C152 49 149 47 151 44C152 42 155 42 158 42Z"
                fill="#FFFFFF"
                fillOpacity="0.65"
              />

              {/* Tiny luminous star at heart center */}
              <path
                d="M120 82L123.5 96.5L138 100L123.5 103.5L120 118L116.5 103.5L102 100L116.5 96.5L120 82Z"
                fill="#FFFFFF"
                fillOpacity="0.88"
              />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
