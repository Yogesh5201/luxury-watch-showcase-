import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function WatchLabCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#watch-lab-scroll-track',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2, // Smooth, responsive physical scrubbing
        }
      });

      // ─────────────────────────────────────────────────────────────────
      // THE SEAMLESS PHYSICAL OPENING SEQUENCE
      // Since all images are perfectly aligned and generated from the exact
      // same product model, simple crossfades will look like a seamless,
      // photorealistic 3D animation.
      // ─────────────────────────────────────────────────────────────────
      
      const transitionDuration = 20;
      const holdDuration = 5;

      // 1. Hero -> Bezel & Crystal Lifted
      tl.to('.layer-01', { opacity: 0, duration: transitionDuration, ease: 'none' }, 0);
      tl.fromTo('.layer-02', 
        { opacity: 0 }, 
        { opacity: 1, duration: transitionDuration, ease: 'none' }, 
        0
      );

      // Hold state slightly
      tl.to('.layer-02', { opacity: 1, duration: holdDuration }, `+=${0}`);

      // 2. Bezel Lifted -> Dial Lifted (Movement Exposed)
      tl.to('.layer-02', { opacity: 0, duration: transitionDuration, ease: 'none' }, `+=${0}`);
      tl.fromTo('.layer-03', 
        { opacity: 0 }, 
        { opacity: 1, duration: transitionDuration, ease: 'none' }, 
        `<` // Sync with previous animation
      );

      // Hold state slightly
      tl.to('.layer-03', { opacity: 1, duration: holdDuration }, `+=${0}`);

      // 3. Dial Lifted -> Full Movement Exposed (Dial out of frame)
      tl.to('.layer-03', { opacity: 0, duration: transitionDuration, ease: 'none' }, `+=${0}`);
      tl.fromTo('.layer-04', 
        { opacity: 0 }, 
        { opacity: 1, duration: transitionDuration, ease: 'none' }, 
        `<`
      );

      // Hold state slightly
      tl.to('.layer-04', { opacity: 1, duration: holdDuration }, `+=${0}`);

      // 4. Movement -> Exploded View
      // Add a slight vertical push to transition into the fully separated exploded view
      tl.to('.layer-04', { y: '5vh', opacity: 0, duration: transitionDuration, ease: 'power1.inOut' }, `+=${0}`);
      tl.fromTo('.layer-05', 
        { y: '-5vh', opacity: 0 }, 
        { y: '0vh', opacity: 1, duration: transitionDuration, ease: 'power1.inOut' }, 
        `<`
      );

      // Hold state slightly
      tl.to('.layer-05', { opacity: 1, duration: holdDuration }, `+=${0}`);

      // 5. Exploded View -> Macro Tourbillon (The Dive)
      // Subtle scale up as we crossfade into the macro to create depth
      tl.to('.layer-05', { scale: 1.1, opacity: 0, duration: transitionDuration, ease: 'power1.inOut' }, `+=${0}`);
      tl.fromTo('.layer-06', 
        { scale: 0.9, opacity: 0 }, 
        { scale: 1.0, opacity: 1, duration: transitionDuration, ease: 'power1.inOut' }, 
        `<`
      );

      // ─────────────────────────────────────────────────────────────────
      // TYPOGRAPHY CHOREOGRAPHY
      // ─────────────────────────────────────────────────────────────────
      tl.fromTo('.wl-title', { opacity: 0 }, { opacity: 1, duration: 10 }, 5);
      tl.to('.wl-title', { opacity: 0, duration: 10 }, 25);
      
      tl.fromTo('.wl-heart-label', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 10 }, 65);
      tl.to('.wl-heart-label', { opacity: 0, y: -10, duration: 10 }, 90);

    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative w-full bg-[#050505]">
      {/* Scroll Track */}
      <div id="watch-lab-scroll-track" className="w-full" style={{ height: '1600vh' }}></div>

      {/* Sticky Canvas Viewport */}
      <div className="fixed inset-0 w-full h-full pointer-events-none flex items-center justify-center overflow-hidden z-20">
        <div ref={containerRef} className="relative w-full h-full flex items-center justify-center">
          
          {/* STATE 01: Canonical Closed Watch */}
          <img src="/images/eclipse-master-hero.jpg" className="layer-01 absolute w-[60%] max-w-[800px] object-contain will-change-transform" alt="Complete Watch" />
          
          {/* STATE 02: Bezel and Crystal Lifted */}
          <img src="/images/state_04_bezel.jpg" className="layer-02 absolute w-[60%] max-w-[800px] object-contain opacity-0 will-change-transform" alt="Bezel Lifted" />

          {/* STATE 03: Dial Lifted */}
          <img src="/images/state_05_dial.jpg" className="layer-03 absolute w-[60%] max-w-[800px] object-contain opacity-0 will-change-transform" alt="Dial Lifted" />

          {/* STATE 04: Movement Exposed */}
          <img src="/images/state_06_movement.jpg" className="layer-04 absolute w-[60%] max-w-[800px] object-contain opacity-0 will-change-transform" alt="Movement Exposed" />

          {/* STATE 05: Fully Exploded */}
          <img src="/images/exploded-watch.jpg" className="layer-05 absolute w-[70%] max-w-[900px] object-contain opacity-0 will-change-transform" alt="Exploded View" />

          {/* STATE 06: Macro Tourbillon */}
          <img src="/images/macro-tourbillon.jpg" className="layer-06 absolute w-[100%] h-[100%] object-cover opacity-0 will-change-transform" alt="Macro Tourbillon" />

          {/* Typography */}
          <div className="wl-title absolute bottom-[10%] left-0 right-0 text-center z-50 opacity-0 pointer-events-none mix-blend-difference">
            <h1 className="font-serif text-5xl md:text-7xl tracking-[0.25em] text-ivory uppercase">Eclipse</h1>
            <p className="font-sans text-[10px] tracking-[0.5em] text-champagne uppercase mt-3">Time, Refined.</p>
          </div>

          <div className="wl-heart-label absolute top-[10%] left-0 right-0 text-center z-50 opacity-0 pointer-events-none mix-blend-difference">
            <p className="font-sans text-[9px] tracking-[0.5em] text-champagne uppercase">The Heart of Eclipse</p>
            <p className="font-sans text-[9px] tracking-[0.3em] text-gray-400 uppercase mt-2">Mechanical Perfection</p>
          </div>

        </div>
      </div>
    </section>
  );
}
