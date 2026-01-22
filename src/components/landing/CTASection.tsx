import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

export default function CTASection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-10 blur-3xl"
        style={{ 
          background: 'radial-gradient(ellipse, hsl(42, 65%, 55%) 0%, transparent 70%)'
        }}
      />
      
      <div className="container relative z-10 px-4">
        <div 
          className={`max-w-2xl mx-auto text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-xs tracking-[0.4em] text-muted-foreground uppercase font-body mb-4">
            Experience Luxury
          </p>
          
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream font-light mb-6">
            Begin Your <span className="text-gradient-gold">Journey</span>
          </h2>
          
          <p className="text-muted-foreground font-body mb-10 max-w-lg mx-auto">
            Discover the art of tea-inspired perfumery. Each bottle is a testament 
            to centuries of tradition and the pursuit of olfactory excellence.
          </p>

          {/* Size options */}
          <div 
            className={`flex justify-center gap-6 mb-10 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {[
              { size: '30ml', price: '€185' },
              { size: '50ml', price: '€275' },
              { size: '100ml', price: '€395' }
            ].map((option) => (
              <div 
                key={option.size}
                className="group cursor-pointer px-6 py-4 border border-border/50 hover:border-primary transition-all duration-300"
              >
                <p className="font-display text-lg text-cream group-hover:text-primary transition-colors">
                  {option.size}
                </p>
                <p className="text-sm text-muted-foreground font-body">
                  {option.price}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div 
            className={`transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <Button 
              size="lg"
              className="px-12 py-6 text-base tracking-widest uppercase font-body font-light bg-primary hover:bg-primary/90 text-primary-foreground glow-gold"
            >
              Discover the Fragrance
            </Button>
            
            <p className="mt-6 text-xs text-muted-foreground">
              Complimentary shipping on orders over €250
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}