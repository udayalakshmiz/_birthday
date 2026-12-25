import { useEffect, useRef } from 'react';

/**
 * StarfieldCanvas
 * Renders a dreamy, lightweight midnight-blue night sky filled with gently
 * twinkling stars and occasional drifting stardust orbs.
 * Automatically lowers star count on mobile devices for smooth 60fps performance.
 */
export default function StarfieldCanvas({ reducedMotion = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Lower particle count on mobile screens to keep battery & performance happy
    const isMobile = width < 768;
    const starCount = isMobile ? 65 : 145;

    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.55 + 0.35,
      baseAlpha: Math.random() * 0.55 + 0.2,
      twinkleSpeed: Math.random() * 0.018 + 0.005,
      phase: Math.random() * Math.PI * 2,
      driftY: Math.random() * 0.14 + 0.03,
      hue: Math.random() > 0.85 ? '#E8D8BC' : Math.random() > 0.4 ? '#DCEBFA' : '#83B8E8',
    }));

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.globalAlpha = s.baseAlpha;
        ctx.fillStyle = s.hue;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    if (reducedMotion) {
      drawStatic();
      const handleStaticResize = () => {
        resize();
        drawStatic();
      };
      window.addEventListener('resize', handleStaticResize);
      return () => {
        window.removeEventListener('resize', handleStaticResize);
      };
    }

    let time = 0;
    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        s.y -= s.driftY;
        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }

        const twinkle = Math.sin(time * s.twinkleSpeed + s.phase) * 0.35 + 0.65;
        ctx.globalAlpha = s.baseAlpha * twinkle;
        ctx.fillStyle = s.hue;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();

        // Give the brightest stars a soft halo
        if (s.radius > 1.45) {
          ctx.globalAlpha = s.baseAlpha * twinkle * 0.28;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(render);
    };

    render();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="starfield-canvas" aria-hidden="true" />;
}
