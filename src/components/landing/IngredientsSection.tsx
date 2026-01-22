import { useEffect, useRef, useState } from 'react';

interface IngredientProps {
  name: string;
  origin: string;
  description: string;
  delay: number;
  isVisible: boolean;
}

function Ingredient({ name, origin, description, delay, isVisible }: IngredientProps) {
  return (
    <div 
      className={`group relative p-6 border border-border/50 hover:border-primary/50 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Hover glow effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/5 to-transparent" />
      
      <div className="relative z-10">
        <h3 className="font-display text-xl text-cream mb-1">{name}</h3>
        <p className="text-xs tracking-wider text-primary uppercase font-body mb-3">{origin}</p>
        <p className="text-sm text-muted-foreground font-body leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default function IngredientsSection() {
  const [isVisible, setIsVisible] = useState(false);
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const ingredients = [
    {
      name: 'Calabrian Bergamot',
      origin: 'Southern Italy',
      description: 'Hand-harvested citrus essence with bright, aromatic complexity.'
    },
    {
      name: 'Silver Needle White Tea',
      origin: 'Fujian, China',
      description: 'The rarest of white teas, offering delicate, ethereal notes.'
    },
    {
      name: 'Jasmine Sambac',
      origin: 'Grasse, France',
      description: 'Night-blooming jasmine captured through enfleurage technique.'
    },
    {
      name: 'Aged Oolong',
      origin: 'Wuyi Mountains',
      description: 'Twenty-year aged tea leaves with deep, complex character.'
    },
    {
      name: 'Mysore Sandalwood',
      origin: 'Karnataka, India',
      description: 'Sustainably sourced, creamy sandalwood with exceptional depth.'
    },
    {
      name: 'Baltic Amber',
      origin: 'Lithuania',
      description: 'Fossilized resin adding warmth and timeless resonance.'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative py-32 bg-card/30"
    >
      <div className="container relative z-10 px-4">
        {/* Section header */}
        <div 
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-xs tracking-[0.4em] text-muted-foreground uppercase font-body mb-4">
            Rare Essences
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream font-light">
            The <span className="text-gradient-gold">Ingredients</span>
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-muted-foreground font-body">
            Sourced from the world's most prestigious regions, each ingredient 
            is selected for its exceptional quality and aromatic character.
          </p>
        </div>

        {/* Ingredients grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {ingredients.map((ingredient, index) => (
            <Ingredient
              key={ingredient.name}
              {...ingredient}
              delay={index * 100}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}