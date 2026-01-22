import { useEffect, useState } from 'react';
import PerfumeBottle3D from '../PerfumeBottle3D';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.3;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-navy-deep via-background to-background"
        style={{ transform: `translateY(${parallaxOffset * 0.1}px)` }}
      />
      
      {/* Ambient glow effect */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl animate-glow-pulse"
        style={{ 
          background: 'radial-gradient(circle, hsl(42, 65%, 55%) 0%, transparent 70%)',
          transform: `translate(-50%, calc(-50% + ${parallaxOffset * 0.2}px))`
        }}
      />
      
      {/* Content container */}
      <div className="container relative z-10 flex flex-col items-center justify-center px-4">
        {/* Brand name - top */}
        <div 
          className={`text-center mb-8 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transform: `translateY(${-parallaxOffset * 0.5}px)` }}
        >
          <p className="text-xs tracking-[0.4em] text-cream-muted uppercase font-body font-light mb-4">
            Maison de Parfum
          </p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-light tracking-wide text-gradient-gold">
            JINGUCHA
          </h1>
        </div>

        {/* 3D Bottle */}
        <div 
          className={`w-full max-w-lg h-[400px] md:h-[500px] transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          style={{ transform: `translateY(${-parallaxOffset * 0.2}px)` }}
        >
          <PerfumeBottle3D scrollY={scrollY} />
        </div>

        {/* Tagline - bottom */}
        <div 
          className={`text-center mt-8 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transform: `translateY(${-parallaxOffset * 0.3}px)` }}
        >
          <p className="font-display text-xl md:text-2xl lg:text-3xl text-cream italic font-light">
            Where Ancient Tea Traditions Meet Modern Perfumery
          </p>
          <p className="text-sm text-muted-foreground mt-4 tracking-widest uppercase font-body">
            Eau de Parfum
          </p>
        </div>

        {/* Scroll indicator */}
        <div 
          className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-xs tracking-widest uppercase">Discover</span>
            <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}