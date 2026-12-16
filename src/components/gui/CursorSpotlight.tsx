import React, { useEffect, useRef } from 'react';

export const CursorSpotlight: React.FC = () => {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    // Bỏ qua nếu thiết bị chỉ dùng cảm ứng (mobile/tablet)
    if (window.matchMedia('(pointer: coarse)').matches) {
      el.style.display = 'none';
      return;
    }

    let rafId: number | null = null;
    let targetX = -9999;
    let targetY = -9999;

    const updatePosition = () => {
      el.style.setProperty('--mouse-x', `${targetX}px`);
      el.style.setProperty('--mouse-y', `${targetY}px`);
      rafId = null;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    const handleMouseLeave = () => {
      targetX = -9999;
      targetY = -9999;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="cursor-spotlight-layer pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
    />
  );
};