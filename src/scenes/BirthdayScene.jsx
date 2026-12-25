import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { splineScenes } from '../data/splineScenes';
import { useInView } from '../hooks/useScrollAnimation';

const Spline = lazy(() => import('@splinetool/react-spline'));

/**
 * BirthdayScene (used in Section 2 & Section 6)
 * Displays the monumental metallic silver & icy-blue 3D number "21".
 *
 * - Lazy-loads the Spline scene ONLY when scrolled into view AND when
 *   a real URL is pasted in `src/data/splineScenes.js`.
 * - Otherwise displays a sculpted layered 3D metallic silver "21"
 *   with icy-blue shimmer, orbiting ring, and smooth mouse parallax.
 */
export default function BirthdayScene({ variant = 'hero', reducedMotion = false }) {
  const wrapperRef = useRef(null);
  const inView = useInView(wrapperRef, '300px');
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [splineFailed, setSplineFailed] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const sceneUrl = splineScenes.birthday21.url?.trim();
  const shouldLoadSpline = Boolean(sceneUrl) && inView && !splineFailed;

  useEffect(() => {
    if (reducedMotion || shouldLoadSpline) return;

    const handleMove = (event) => {
      const point = event.touches ? event.touches[0] : event;
      if (!point) return;
      const nx = (point.clientX / window.innerWidth - 0.5) * 2;
      const ny = (point.clientY / window.innerHeight - 0.5) * 2;
      setTilt({ x: -ny * 10, y: nx * 16 });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [reducedMotion, shouldLoadSpline]);

  return (
    <div ref={wrapperRef} className="scene-21-wrapper">
      {/* Real Spline Scene (only mounted near viewport when URL exists) */}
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

      {/* Sculpted Metallic Silver 3D "21" Fallback */}
      {(!shouldLoadSpline || !splineLoaded) && (
        <div
          className="number-21-stage"
          style={{
            transform: reducedMotion
              ? 'none'
              : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
          aria-label="Metallic silver 3D number 21"
        >
          <div className="number-21-aura" aria-hidden="true" />
          <div
            className={`number-21-ring ${variant === 'journey' ? 'is-journey' : ''}`}
            aria-hidden="true"
          >
            <span className="heart-orbit-star" />
          </div>

          <span className="heart-spark" style={{ top: '16%', left: '16%', '--dur': '3s', '--delay': '0.1s' }} aria-hidden="true" />
          <span className="heart-spark" style={{ top: '24%', right: '14%', '--dur': '2.4s', '--delay': '0.7s' }} aria-hidden="true" />
          <span className="heart-spark" style={{ bottom: '18%', right: '22%', '--dur': '3.3s', '--delay': '0.4s' }} aria-hidden="true" />

          <div className="number-21-3d">
            <span className="number-21-face">21</span>
            <span className="number-21-depth" aria-hidden="true">21</span>
            <span className="number-21-depth layer-2" aria-hidden="true">21</span>
          </div>
        </div>
      )}
    </div>
  );
}
