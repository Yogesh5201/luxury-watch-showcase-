import { useState, useEffect } from 'react';
import gsap from 'gsap';

export function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => setLoading(false)
    });

    tl.to('.preloader-line', {
      scaleX: 1,
      duration: 1.5,
      ease: 'power3.inOut'
    })
    .to('.preloader-text-2', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.5')
    .to('.preloader-container', {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut',
      delay: 0.5
    });
  }, []);

  if (!loading) return null;

  return (
    <div className="preloader-container fixed inset-0 z-[100] bg-obsidian flex flex-col items-center justify-center text-ivory">
      <div className="flex flex-col items-center overflow-hidden">
        <h1 className="font-serif tracking-[0.3em] uppercase text-sm md:text-base text-gray-400 mb-2">Aurum & Noir</h1>
        <h2 className="font-serif text-3xl md:text-5xl tracking-widest mb-6">ECLIPSE</h2>
        
        <div className="w-48 h-[1px] bg-graphite relative overflow-hidden">
          <div className="preloader-line absolute inset-0 bg-champagne origin-left scale-x-0" />
        </div>
        
        <div className="mt-6 overflow-hidden h-6">
          <p className="preloader-text-2 text-xs tracking-[0.4em] uppercase text-champagne opacity-0 translate-y-full">Time, Refined.</p>
        </div>
      </div>
    </div>
  );
}
