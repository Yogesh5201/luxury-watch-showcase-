import { useEffect, useState } from 'react';

const sections = [
  'Reveal', 'Craft', 'Movement', 'Materials', 'Eclipse', 'Access'
];

export function ScrollProgress() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollY / docHeight;
      const index = Math.min(
        sections.length - 1,
        Math.floor(progress * sections.length)
      );
      setActiveIndex(index);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col space-y-6">
      {sections.map((sec, idx) => (
        <div key={idx} className="flex items-center justify-end space-x-4 group">
          <span className={`text-[9px] uppercase tracking-widest transition-all duration-500 ${activeIndex === idx ? 'text-champagne opacity-100 translate-x-0' : 'text-gray-600 opacity-0 translate-x-4 group-hover:opacity-50'}`}>
            {sec}
          </span>
          <div className={`w-[2px] transition-all duration-500 ${activeIndex === idx ? 'h-8 bg-champagne' : 'h-4 bg-graphite group-hover:bg-gray-600'}`}></div>
        </div>
      ))}
    </div>
  );
}
