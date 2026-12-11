import { createContext, useContext, useRef } from 'react';
import type { ReactNode, RefObject } from 'react';

type CameraRefs = {
  heroWatchRef: RefObject<HTMLImageElement | null>;
  macroWatchRef: RefObject<HTMLImageElement | null>;
  explodedWatchRef: RefObject<HTMLImageElement | null>;
  cameraContainerRef: RefObject<HTMLDivElement | null>;
  lightBeamRef: RefObject<HTMLDivElement | null>;
};

const CameraContext = createContext<CameraRefs | null>(null);

export const CameraProvider = ({ children }: { children: ReactNode }) => {
  const heroWatchRef = useRef<HTMLImageElement>(null);
  const macroWatchRef = useRef<HTMLImageElement>(null);
  const explodedWatchRef = useRef<HTMLImageElement>(null);
  const cameraContainerRef = useRef<HTMLDivElement>(null);
  const lightBeamRef = useRef<HTMLDivElement>(null);

  return (
    <CameraContext.Provider value={{ heroWatchRef, macroWatchRef, explodedWatchRef, cameraContainerRef, lightBeamRef }}>
      {children}
    </CameraContext.Provider>
  );
};

export const useCamera = () => {
  const context = useContext(CameraContext);
  if (!context) {
    throw new Error('useCamera must be used within a CameraProvider');
  }
  return context;
};
