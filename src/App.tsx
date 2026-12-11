import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useLenis } from './hooks/useLenis';
import { CameraProvider } from './hooks/CameraContext';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Navigation } from './components/Navigation';
import { ScrollProgress } from './components/ScrollProgress';
import { CameraLayer } from './components/CameraLayer';

import { WatchLabCanvas } from './components/WatchLabCanvas';
import { CraftedSection } from './sections/Crafted';
import { SpecificationsSection } from './sections/Specifications';
import { MaterialsSection } from './sections/Materials';
import { EclipseSection } from './sections/Eclipse';
import { LimitedEditionSection } from './sections/LimitedEdition';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useLenis();

  useLayoutEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <CameraProvider>
      <div className="relative w-full bg-[#050505] text-ivory overflow-x-hidden selection:bg-champagne selection:text-[#050505]">
        <CustomCursor />
        <Preloader />
        <Navigation />
        <ScrollProgress />
        
        {/* We still render CameraLayer for the remaining sections if they need it, but WatchLab is self-contained */}
        <CameraLayer />
        
        <main className="relative z-10 w-full flex flex-col items-center">
          {/* The signature interaction replacing Hero/Macro/Movement */}
          <WatchLabCanvas />
          
          <CraftedSection />
          <SpecificationsSection />
          <MaterialsSection />
          <EclipseSection />
          <LimitedEditionSection />
        </main>
      </div>
    </CameraProvider>
  );
}

export default App;
