import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function SpecificationsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=400%',
          scrub: 1,
          pin: true
        }
      });

      const specs = gsap.utils.toArray('.spec-item');
      specs.forEach((spec, i) => {
        const startTime = i * 2;
        tl.fromTo(spec as Element, 
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out' },
          startTime
        );
        tl.to(spec as Element, { opacity: 0, y: -50, duration: 1.5, ease: 'power2.inOut' }, startTime + 2);
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen w-full flex flex-col items-center justify-center bg-[#050505] z-20">
      <div className="absolute inset-0 flex flex-col items-center justify-center max-w-4xl px-8 pointer-events-none z-30">
        <div className="spec-item absolute text-center opacity-0">
          <h2 className="font-sans font-light text-7xl md:text-9xl tracking-tighter text-ivory mb-2">42</h2>
          <p className="font-sans text-xs tracking-[0.5em] text-champagne uppercase">MM</p>
          <p className="font-serif text-sm tracking-widest text-gray-500 uppercase mt-4">Case Diameter</p>
        </div>
        <div className="spec-item absolute text-center opacity-0">
          <h2 className="font-sans font-light text-7xl md:text-9xl tracking-tighter text-ivory mb-2">72</h2>
          <p className="font-sans text-xs tracking-[0.5em] text-champagne uppercase">HOURS</p>
          <p className="font-serif text-sm tracking-widest text-gray-500 uppercase mt-4">Power Reserve</p>
        </div>
        <div className="spec-item absolute text-center opacity-0">
          <h2 className="font-sans font-light text-7xl md:text-9xl tracking-tighter text-ivory mb-2">217</h2>
          <p className="font-sans text-xs tracking-[0.5em] text-champagne uppercase">COMPONENTS</p>
          <p className="font-serif text-sm tracking-widest text-gray-500 uppercase mt-4">Mechanical Movement</p>
        </div>
        <div className="spec-item absolute text-center opacity-0">
          <h2 className="font-sans font-light text-7xl md:text-9xl tracking-tighter text-ivory mb-2">88</h2>
          <p className="font-sans text-xs tracking-[0.5em] text-champagne uppercase">PIECES</p>
          <p className="font-serif text-sm tracking-widest text-gray-500 uppercase mt-4">Limited Edition</p>
        </div>
      </div>
    </section>
  );
}
