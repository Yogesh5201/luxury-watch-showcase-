import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Only on desktop
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
      });
    };

    const onHover = () => {
      gsap.to(cursor, { scale: 2.5, backgroundColor: 'rgba(197, 160, 89, 0.1)', border: '1px solid rgba(197, 160, 89, 0.5)', duration: 0.3 });
    };

    const onLeave = () => {
      gsap.to(cursor, { scale: 1, backgroundColor: 'rgba(248, 248, 242, 1)', border: 'none', duration: 0.3 });
    };

    window.addEventListener('mousemove', moveCursor);
    
    // Add hover effects to links and buttons dynamically
    const attachHoverEvents = () => {
      document.querySelectorAll('a, button, [role="button"]').forEach(el => {
        el.addEventListener('mouseenter', onHover);
        el.addEventListener('mouseleave', onLeave);
      });
    };

    attachHoverEvents();
    // We should probably setup a mutation observer or just call this after render, but for simplicity here we just do it once.
    setTimeout(attachHoverEvents, 1000);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.querySelectorAll('a, button, [role="button"]').forEach(el => {
        el.removeEventListener('mouseenter', onHover);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return (
    <div 
      ref={cursorRef}
      className="fixed top-0 left-0 w-3 h-3 bg-ivory rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block transform -translate-x-1/2 -translate-y-1/2"
    />
  );
}
