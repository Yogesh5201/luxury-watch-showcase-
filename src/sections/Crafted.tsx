import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function CraftedSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.craft-text-container', 
        { y: '20px', opacity: 0 },
        {
          y: '0px', opacity: 1, duration: 2, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top center', end: 'bottom top', scrub: 1 }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="craft" ref={sectionRef} className="relative h-[100vh] w-full flex items-center justify-end px-10 md:px-24 z-20 bg-[#050505]">
      <div className="craft-text-container max-w-lg text-right z-40">
        <h2 className="font-serif text-4xl md:text-6xl tracking-widest text-ivory mb-6 uppercase">Crafted in<br/><span className="text-champagne">Darkness.</span></h2>
        <div className="h-[1px] w-12 bg-champagne ml-auto mb-6"></div>
        <p className="font-sans text-xs md:text-sm tracking-widest leading-loose text-gray-400 uppercase">
          Every surface is deliberate.<br/>
          Every component has a purpose.
        </p>
      </div>
    </section>
  );
}
