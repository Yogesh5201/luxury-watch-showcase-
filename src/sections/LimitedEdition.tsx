import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function LimitedEditionSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [requested, setRequested] = useState(false);

  const handleRequest = () => {
    setRequested(true);
    setTimeout(() => setRequested(false), 3000);
  };

  const scrollToSpecs = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(sectionRef.current, 
        { opacity: 0 }, 
        { opacity: 1, duration: 1, scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom bottom', scrub: 1 } }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="private-access" ref={sectionRef} className="relative min-h-[150vh] w-full flex flex-col items-center justify-end pb-32 z-40 bg-gradient-to-b from-[#050505] to-black">
      
      <div className="flex flex-col items-center justify-center text-center max-w-xl px-8 mb-[20vh] z-50">
        <h2 className="font-serif text-3xl tracking-[0.2em] text-ivory mb-2">ECLIPSE</h2>
        <p className="font-sans text-[10px] tracking-[0.4em] text-champagne uppercase mb-12">Limited to 88 Pieces</p>
        
        <h3 className="font-sans font-light text-5xl md:text-7xl tracking-tighter text-ivory mb-12">$48,000</h3>
        
        <div className="space-y-2 mb-16">
          <p className="font-serif text-sm tracking-widest text-gray-400">Individually numbered.</p>
          <p className="font-serif text-sm tracking-widest text-gray-400">Swiss mechanical movement.</p>
          <p className="font-serif text-sm tracking-widest text-gray-400">Hand-finished components.</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6 w-full justify-center pointer-events-auto">
          <button 
            onClick={handleRequest}
            className={`w-full sm:w-auto px-10 py-4 font-sans text-xs uppercase tracking-widest transition-all duration-500 ${requested ? 'bg-champagne text-black' : 'bg-ivory text-black hover:bg-champagne hover:text-white'}`}
          >
            {requested ? 'Request Received' : 'Request Private Access'}
          </button>
          <button 
            onClick={scrollToSpecs}
            className="w-full sm:w-auto px-10 py-4 border border-gray-800 text-ivory font-sans text-xs uppercase tracking-widest hover:border-champagne hover:text-champagne transition-colors duration-500"
          >
            Explore Specifications
          </button>
        </div>
      </div>

      <div className="w-full text-center mt-32 opacity-50 z-50">
        <h2 className="font-serif text-2xl tracking-[0.3em] text-ivory mb-2">AURUM & NOIR</h2>
        <p className="font-sans text-[9px] tracking-[0.5em] text-champagne uppercase">Time, Refined.</p>
      </div>
      
    </section>
  );
}
