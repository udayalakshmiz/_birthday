import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { splineScenes } from '../data/splineScenes';
import { useInView } from '../hooks/useScrollAnimation';

const Spline = lazy(() => import('@splinetool/react-spline'));

/**
 * GiftScene (Section 8)
 * Interactive midnight-blue 3D gift box with metallic silver satin ribbon.
 *
 * - Lazy-loads your Spline `.splinecode` URL when set in `src/data/splineScenes.js`.
 * - Triggers the Spline `openEventName` event when clicked.
 * - Includes a complete interactive 3D CSS gift box fallback whose lid lifts
 *   open naturally and reveals a luminous icy-blue glow.
 */
export default function GiftScene({
  isOpen = false,
  isWobbling = false,
  onOpen,
  reducedMotion = false,
}) {
  const wrapperRef = useRef(null);
  const splineAppRef = useRef(null);
  const inView = useInView(wrapperRef, '300px');
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [splineFailed, setSplineFailed] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const sceneUrl = splineScenes.giftBox.url?.trim();
  const shouldLoadSpline = Boolean(sceneUrl) && inView && !splineFailed;

  // Trigger optional Spline event when gift is opened
  useEffect(() => {
    if (isOpen && splineAppRef.current && splineScenes.giftBox.openEventName) {
      try {
        splineAppRef.current.emitEvent('mouseDown', splineScenes.giftBox.openEventName);
      } catch {
        // Ignore gracefully if the user's Spline file uses a different event name
      }
    }
  }, [isOpen]);

  useEffect(() => {
    if (reducedMotion || shouldLoadSpline || isOpen) return;

    const handleMove = (event) => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      setTilt({
        x: Math.max(-1, Math.min(1, -ny)) * 8,
        y: Math.max(-1, Math.min(1, nx)) * 12,
      });
    };

    const handleLeave = () => setTilt({ x: 0, y: 0 });

    const el = wrapperRef.current;
    el?.addEventListener('mousemove', handleMove);
    el?.addEventListener('mouseleave', handleLeave);
    return () => {
      el?.removeEventListener('mousemove', handleMove);
      el?.removeEventListener('mouseleave', handleLeave);
    };
  }, [reducedMotion, shouldLoadSpline, isOpen]);

  return (
    <div ref={wrapperRef} className="gift-scene-container">
      {/* Real Spline Scene (only mounted near viewport when URL exists) */}
      {shouldLoadSpline && (
        <div
          className="spline-canvas-wrapper"
          style={{ opacity: splineLoaded ? 1 : 0 }}
          onClick={onOpen}
        >
          <Suspense fallback={null}>
            <Spline
              scene={sceneUrl}
              onLoad={(app) => {
                splineAppRef.current = app;
                setSplineLoaded(true);
              }}
              onError={() => setSplineFailed(true)}
            />
          </Suspense>
        </div>
      )}

      {/* Interactive 3D Midnight-Blue Gift Box Fallback */}
      {(!shouldLoadSpline || !splineLoaded) && (
        <button
          type="button"
          className={`css-gift-trigger ${isOpen ? 'is-open' : ''} ${isWobbling ? 'is-wobbling' : ''}`}
          onClick={onOpen}
          aria-label={isOpen ? 'Gift box opened' : 'Click to open your birthday gift box'}
          style={{
            transform:
              reducedMotion || isOpen
                ? 'none'
                : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          <span className="gift-shadow-pool" aria-hidden="true" />
          <span className="gift-inner-glow" aria-hidden="true" />

          <div className="gift-box-3d" aria-hidden="true">
            {/* Gift Box Base */}
            <div className="gift-face front" />
            <div className="gift-face back" />
            <div className="gift-face left" />
            <div className="gift-face right" />
            <div className="gift-face bottom" />

            {/* Opening 3D Lid + Silver Ribbon Bow */}
            <div className="gift-lid">
              <div className="lid-top">
                <div className="gift-bow">
                  <span className="bow-loop left" />
                  <span className="bow-loop right" />
                  <span className="bow-knot" />
                </div>
              </div>
              <div className="lid-side front" />
              <div className="lid-side back" />
              <div className="lid-side left" />
              <div className="lid-side right" />
            </div>
          </div>
        </button>
      )}
    </div>
  );
}
