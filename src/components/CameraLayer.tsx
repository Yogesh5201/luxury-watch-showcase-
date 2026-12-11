import { useCamera } from '../hooks/CameraContext';

export function CameraLayer() {
  const { heroWatchRef, macroWatchRef, explodedWatchRef, cameraContainerRef, lightBeamRef } = useCamera();

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center"
      style={{ perspective: '1200px' }}
    >
      <div className="camera-bg absolute inset-0 bg-obsidian z-0"></div>

      <div 
        ref={cameraContainerRef} 
        className="relative w-full h-full flex items-center justify-center origin-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div 
          ref={lightBeamRef}
          className="absolute inset-0 bg-champagne opacity-0 mix-blend-overlay w-[10%] -skew-x-[45deg] blur-3xl z-50 pointer-events-none"
          style={{ left: '-30%' }}
        />

        <div className="camera-hero-container absolute w-[65%] max-w-[800px] aspect-square flex items-center justify-center z-20 will-change-transform">
          <img 
            ref={heroWatchRef}
            src="/images/eclipse-front.jpg" 
            alt="Eclipse Watch Hero"
            className="w-full h-full object-contain opacity-0 will-change-transform"
          />
        </div>

        <img 
          ref={macroWatchRef}
          src="/images/macro-tourbillon.jpg" 
          alt="Eclipse Macro"
          className="absolute w-full h-full object-cover opacity-0 z-30 will-change-transform"
        />

        <img 
          ref={explodedWatchRef}
          src="/images/exploded-watch.jpg" 
          alt="Eclipse Exploded"
          className="absolute w-[70%] max-w-[900px] object-contain opacity-0 z-10 will-change-transform"
        />
      </div>
    </div>
  );
}
