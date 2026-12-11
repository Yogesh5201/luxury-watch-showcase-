import { useEffect, useState } from 'react';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 flex items-center justify-between px-8 md:px-16 py-8 transition-all duration-700 ${scrolled ? 'bg-obsidian/80 backdrop-blur-md py-4' : 'bg-transparent'}`}>
      <div className="font-serif tracking-[0.2em] text-sm uppercase">
        Aurum & Noir
      </div>
      
      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-12 text-[10px] tracking-widest text-gray-400 uppercase">
        <a href="#collection" className="hover:text-champagne transition-colors relative group">
          Collection
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-champagne transition-all duration-300 group-hover:w-full"></span>
        </a>
        <a href="#craft" className="hover:text-champagne transition-colors relative group">
          Craft
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-champagne transition-all duration-300 group-hover:w-full"></span>
        </a>
        <a href="#movement" className="hover:text-champagne transition-colors relative group">
          Movement
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-champagne transition-all duration-300 group-hover:w-full"></span>
        </a>
      </div>

      <a href="#private-access" className="text-[10px] tracking-widest uppercase border border-graphite hover:border-champagne hover:text-champagne px-6 py-3 transition-colors hidden md:block">
        Private Access
      </a>
      
      {/* Mobile Menu Toggle */}
      <button className="md:hidden text-xs tracking-widest uppercase">
        Menu
      </button>
    </nav>
  );
}
