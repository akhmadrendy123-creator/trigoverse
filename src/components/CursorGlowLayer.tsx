import React, { useEffect, useRef } from 'react';

export const CursorGlowLayer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const MAX_POINTS = 32;
    const points: Array<{ x: number; y: number }> = [];
    const target = { x: -999, y: -999, active: false };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!target.active) {
        target.active = true;
        points.length = 0;
        for (let i = 0; i < MAX_POINTS; i++) {
          points.push({ x: e.clientX, y: e.clientY });
        }
      }
    };

    const handleMouseLeave = () => {
      target.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      if (points.length > 1) {
        if (target.active) {
          points[0].x += (target.x - points[0].x) * 0.42;
          points[0].y += (target.y - points[0].y) * 0.42;

          for (let i = 1; i < points.length; i++) {
            const prev = points[i - 1];
            const curr = points[i];
            const followSpeed = Math.max(0.24, 0.48 - i * 0.006);
            curr.x += (prev.x - curr.x) * followSpeed;
            curr.y += (prev.y - curr.y) * followSpeed;
          }
        } else {
          for (let i = 1; i < points.length; i++) {
            points[i].x += (points[0].x - points[i].x) * 0.25;
            points[i].y += (points[0].y - points[i].y) * 0.25;
          }
          const tailDist = Math.hypot(
            points[points.length - 1].x - points[0].x,
            points[points.length - 1].y - points[0].y
          );
          if (tailDist < 1.5) {
            points.length = 0;
          }
        }
      }

      if (points.length > 2) {
        const head = points[0];
        const tail = points[points.length - 1];
        const bodyLength = Math.hypot(head.x - tail.x, head.y - tail.y);

        if (bodyLength > 0.8) {
          ctx.save();
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          for (let i = points.length - 2; i >= 1; i--) {
            const progress = 1 - i / (points.length - 1);
            const p0 = points[i + 1];
            const p1 = points[i];
            const p2 = points[i - 1];

            const mid1X = (p0.x + p1.x) * 0.5;
            const mid1Y = (p0.y + p1.y) * 0.5;
            const mid2X = (p1.x + p2.x) * 0.5;
            const mid2Y = (p1.y + p2.y) * 0.5;

            const outerWidth = 2 + Math.pow(progress, 1.35) * 18;
            ctx.beginPath();
            ctx.moveTo(mid1X, mid1Y);
            ctx.quadraticCurveTo(p1.x, p1.y, mid2X, mid2Y);
            ctx.strokeStyle =
              progress > 0.45
                ? `rgba(72, 223, 255, ${0.06 + progress * 0.2})`
                : `rgba(217, 70, 239, ${0.04 + progress * 0.22})`;
            ctx.lineWidth = outerWidth;
            ctx.stroke();

            const midWidth = 1 + Math.pow(progress, 1.2) * 7.5;
            ctx.beginPath();
            ctx.moveTo(mid1X, mid1Y);
            ctx.quadraticCurveTo(p1.x, p1.y, mid2X, mid2Y);
            ctx.strokeStyle =
              progress > 0.35
                ? `rgba(72, 223, 255, ${0.15 + progress * 0.65})`
                : `rgba(57, 120, 246, ${0.1 + progress * 0.55})`;
            ctx.lineWidth = midWidth;
            ctx.stroke();

            if (progress > 0.35) {
              const coreWidth = (progress - 0.35) * 4.5;
              ctx.beginPath();
              ctx.moveTo(mid1X, mid1Y);
              ctx.quadraticCurveTo(p1.x, p1.y, mid2X, mid2Y);
              ctx.strokeStyle = `rgba(224, 248, 255, ${(progress - 0.35) * 1.15})`;
              ctx.lineWidth = coreWidth;
              ctx.stroke();
            }
          }

          const headGlow = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 16);
          headGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
          headGlow.addColorStop(0.35, 'rgba(72, 223, 255, 0.65)');
          headGlow.addColorStop(1, 'rgba(72, 223, 255, 0)');
          ctx.fillStyle = headGlow;
          ctx.beginPath();
          ctx.arc(head.x, head.y, 16, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[1]" />;
};

export default CursorGlowLayer;
