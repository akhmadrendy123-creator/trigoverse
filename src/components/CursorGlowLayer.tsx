import React, { useEffect, useRef } from 'react';

interface CursorGlowLayerProps {
  primaryColor?: string;
  secondaryColor?: string;
  showGrid?: boolean;
  className?: string;
}

export const CursorGlowLayer: React.FC<CursorGlowLayerProps> = ({
  primaryColor = 'rgba(56, 189, 248, 0.30)',
  secondaryColor = 'rgba(192, 132, 252, 0.22)',
  showGrid = true,
  className = 'z-[5]',
}) => {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let trailX = targetX;
    let trailY = targetY;
    let isVisible = false;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        el.style.setProperty('--cursor-opacity', '1');
      }

      el.style.setProperty('--x', `${targetX}px`);
      el.style.setProperty('--y', `${targetY}px`);
    };

    const handlePointerLeave = () => {
      isVisible = false;
      el.style.setProperty('--cursor-opacity', '0');
    };

    const animateTrail = () => {
      trailX += (targetX - trailX) * 0.12;
      trailY += (targetY - trailY) * 0.12;
      el.style.setProperty('--trail-x', `${trailX.toFixed(1)}px`);
      el.style.setProperty('--trail-y', `${trailY.toFixed(1)}px`);
      rafId = requestAnimationFrame(animateTrail);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    rafId = requestAnimationFrame(animateTrail);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      style={
        {
          '--x': '50%',
          '--y': '50%',
          '--trail-x': '50%',
          '--trail-y': '50%',
          '--cursor-opacity': '0',
        } as React.CSSProperties
      }
      className={`pointer-events-none fixed inset-0 overflow-hidden ${className}`}
    >
      {/* 1. Aura Warna Sekunder dengan Ekor Halus */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: 'var(--cursor-opacity)',
          background: `radial-gradient(540px circle at var(--trail-x) var(--trail-y), ${secondaryColor}, transparent 75%)`,
        }}
      />

      {/* 2. Sorotan Warna Utama Tepat di Posisi Kursor */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 'var(--cursor-opacity)',
          background: `radial-gradient(280px circle at var(--x) var(--y), ${primaryColor}, transparent 72%)`,
        }}
      />

      {/* 3. Kisi Koordinat Taktis yang Menyala di Sekitar Kursor */}
      {showGrid && (
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: 'calc(var(--cursor-opacity) * 0.6)',
            backgroundImage:
              'linear-gradient(to right, rgba(56, 189, 248, 0.24) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.24) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            WebkitMaskImage:
              'radial-gradient(240px circle at var(--x) var(--y), black 0%, transparent 75%)',
            maskImage:
              'radial-gradient(240px circle at var(--x) var(--y), black 0%, transparent 75%)',
          }}
        />
      )}
    </div>
  );
};

export default CursorGlowLayer;
