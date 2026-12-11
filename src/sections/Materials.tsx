import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function MaterialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=300%', 
          scrub: 1,
          pin: true,
        }
      });

      tl.to('.material-img-1', { scale: 1.03, duration: 2, ease: 'none' }, 0); 
      tl.to('.material-text-1', { opacity: 0, y: -20, duration: 1 }, 1);
      
      tl.fromTo('.material-img-2', 
        { opacity: 0, scale: 0.97 }, 
        { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.inOut' }, 
        1.5
      );
      tl.fromTo('.material-text-2', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 }, 2);

      tl.to('.material-img-2', { scale: 1.03, duration: 2, ease: 'none' }, 3);
      tl.to('.material-text-2', { opacity: 0, y: -20, duration: 1 }, 4);

      tl.fromTo('.material-img-3', 
        { opacity: 0, scale: 0.97 }, 
        { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.inOut' }, 
        4.5
      );
      tl.fromTo('.material-text-3', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 }, 5);
      
      tl.to('.material-img-3', { scale: 1.03, duration: 2, ease: 'none' }, 6);
      tl.to('.material-img-3', { opacity: 0, duration: 1.5, ease: 'power2.inOut' }, 8);
      tl.to('.material-text-3', { opacity: 0, duration: 1 }, 8);
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen w-full bg-[#050505] overflow-hidden z-20">
      <img src="/images/material-titanium.jpg" alt="Titanium" className="material-img-1 absolute inset-0 w-full h-full object-cover will-change-transform" />
      <img src="/images/material-sapphire.jpg" alt="Sapphire" className="material-img-2 absolute inset-0 w-full h-full object-cover opacity-0 will-change-transform" />
      <img src="/images/material-alligator.jpg" alt="Alligator" className="material-img-3 absolute inset-0 w-full h-full object-cover opacity-0 will-change-transform" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/30 to-transparent z-10 pointer-events-none"></div>

      <div className="absolute inset-0 flex items-center justify-center text-center z-20 pointer-events-none">
        <div className="material-text-1 absolute">
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-champagne mb-4">Material / 01</p>
          <h2 className="font-serif text-4xl md:text-7xl tracking-widest text-ivory uppercase">Grade-5<br/>Titanium</h2>
        </div>
        <div className="material-text-2 absolute opacity-0">
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-champagne mb-4">Material / 02</p>
          <h2 className="font-serif text-4xl md:text-7xl tracking-widest text-ivory uppercase">Sapphire<br/>Crystal</h2>
        </div>
        <div className="material-text-3 absolute opacity-0">
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-champagne mb-4">Material / 03</p>
          <h2 className="font-serif text-4xl md:text-7xl tracking-widest text-ivory uppercase">Black<br/>Alligator</h2>
        </div>
      </div>
    </section>
  );
}
