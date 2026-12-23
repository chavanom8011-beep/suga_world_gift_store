import { useEffect, useRef } from 'react';

/**
 * Global fixed dual-texture fabric backdrop.
 * - Two stacked seamlessly tiling fabric layers cross-fade on theme toggle.
 * - Scroll shifts background-position-y opposite to content flow
 *   (window.scrollY * 0.45), smoothed with requestAnimationFrame + lerp.
 */
export default function FabricBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    let current = 0;
    let frameId = 0;
    let running = true;
    const maxShift = () => Math.max(0, (window.innerHeight * 0.18));

    const onScroll = () => {
      // Gentle reverse shift around center, clamped so background-size: cover
      // never exposes an empty edge on any page length.
      const span = maxShift() * 2;
      const wrapped = ((window.scrollY * 0.45) % span + span) % span;
      state.target = wrapped - maxShift();
    };

    const state = { target: 0 };

    const tick = () => {
      if (!running) return;
      current += (state.target - current) * 0.12;
      if (Math.abs(state.target - current) < 0.05) current = state.target;
      containerRef.current?.style.setProperty('--fabric-parallax-y', `${current.toFixed(2)}px`);
      frameId = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    frameId = requestAnimationFrame(tick);

    return () => {
      running = false;
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div ref={containerRef} className="fabric-backdrop" aria-hidden="true">
      <div className="fabric-layer fabric-layer--light" />
      <div className="fabric-layer fabric-layer--dark" />
      <div className="fabric-vignette" />
    </div>
  );
}
