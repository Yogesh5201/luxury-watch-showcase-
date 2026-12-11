import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function EclipseSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: 1,
          pin: true
        }
      });

      tl.fromTo('.eclipse-watch-img', 
        { opacity: 0, filter: 'brightness(0)' }, 
        { opacity: 1, filter: 'brightness(1)', duration: 2, ease: 'power2.inOut' }, 
        1
      );
      
      tl.fromTo('.eclipse-light-beam',
        { left: '-20%', opacity: 0, filter: 'blur(30px)' },
        { left: '120%', opacity: 0.3, filter: 'blur(30px)', duration: 4, ease: 'none' },
        0
      );
      
      tl.fromTo('.eclipse-text-1', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out' }, 1.5);
      tl.fromTo('.eclipse-text-2', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out' }, 2.5);
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen w-full flex items-center justify-center z-30 bg-[#050505] overflow-hidden">
      
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <img src="/images/eclipse-front.jpg" className="eclipse-watch-img w-[60%] max-w-[800px] object-contain opacity-0" alt="Eclipse" />
        <div className="eclipse-light-beam absolute inset-0 w-[10%] bg-champagne mix-blend-overlay opacity-0 -skew-x-[45deg] blur-3xl z-20" style={{ left: '-30%' }} />
      </div>

      <div className="absolute top-[25%] text-center w-full z-40 pointer-events-none">
        <p className="eclipse-text-1 font-sans text-xs tracking-[0.4em] text-champagne uppercase mb-4 opacity-0">When light meets time.</p>
      </div>

      <div className="absolute bottom-[20%] text-center w-full z-40 pointer-events-none">
        <h2 className="eclipse-text-2 font-serif text-6xl md:text-9xl tracking-[0.2em] text-ivory opacity-0">ECLIPSE.</h2>
      </div>
    </section>
  );
}
