import { useEffect, useRef, useState } from 'react';

export default function BrandStorySection() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Parallax background element */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{ 
          backgroundImage: `radial-gradient(circle at 30% 50%, hsl(42, 65%, 55%) 0%, transparent 50%)`,
          transform: `translateY(${scrollY * 0.1}px)`
        }}
      />
      
      <div className="container relative z-10 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div 
            className={`text-center mb-16 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-xs tracking-[0.4em] text-muted-foreground uppercase font-body mb-4">
              Our Heritage
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream font-light">
              The <span className="text-gradient-gold">Story</span>
            </h2>
          </div>

          {/* Story content */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left column - Main story */}
            <div 
              className={`space-y-6 transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              <p className="font-display text-3xl md:text-4xl text-cream font-light leading-relaxed">
                Born from the mist-shrouded mountains where ancient tea masters perfected their craft.
              </p>
              
              <div className="w-16 h-px bg-primary" />
              
              <p className="text-muted-foreground font-body leading-relaxed">
                Jingucha represents the harmonious fusion of Eastern tea ceremony traditions 
                and Western perfumery artistry. Each bottle captures centuries of wisdom, 
                distilled into a modern olfactory masterpiece.
              </p>
              
              <p className="text-muted-foreground font-body leading-relaxed">
                Our master perfumers travel to remote tea plantations, selecting only the 
                rarest leaves harvested at the precise moment of aromatic perfection. 
                This dedication to excellence defines every drop of Jingucha.
              </p>
            </div>

            {/* Right column - Values/principles */}
            <div 
              className={`space-y-8 transition-all duration-700 delay-400 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
            >
              {[
                {
                  title: 'Heritage',
                  description: 'Inspired by tea ceremonies dating back over a thousand years, honoring traditions while embracing innovation.'
                },
                {
                  title: 'Craftsmanship',
                  description: 'Each fragrance is meticulously composed over months, with over 200 iterations before perfection is achieved.'
                },
                {
                  title: 'Sustainability',
                  description: 'Ethically sourced ingredients from certified organic tea estates, supporting local communities and ecosystems.'
                }
              ].map((item, index) => (
                <div 
                  key={item.title}
                  className="border-l border-primary/30 pl-6"
                >
                  <h3 className="font-display text-xl text-primary mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quote */}
          <div 
            className={`mt-20 text-center transition-all duration-700 delay-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <blockquote className="font-display text-2xl md:text-3xl text-cream italic font-light max-w-2xl mx-auto">
              "In the ritual of tea, we found the poetry of perfume."
            </blockquote>
            <cite className="block mt-4 text-xs tracking-widest text-muted-foreground uppercase font-body">
              — The House of Jingucha
            </cite>
          </div>
        </div>
      </div>
    </section>
  );
}