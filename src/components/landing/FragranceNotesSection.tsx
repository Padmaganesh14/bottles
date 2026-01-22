import { useEffect, useRef, useState } from 'react';

interface NoteCardProps {
  title: string;
  notes: string[];
  description: string;
  delay: number;
  isVisible: boolean;
}

function NoteCard({ title, notes, description, delay, isVisible }: NoteCardProps) {
  return (
    <div 
      className={`text-center p-8 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="w-px h-16 bg-gradient-to-b from-transparent via-primary to-transparent mx-auto mb-6" />
      
      <h3 className="font-display text-sm tracking-[0.3em] text-primary uppercase mb-4">
        {title}
      </h3>
      
      <div className="space-y-2 mb-6">
        {notes.map((note, index) => (
          <p key={index} className="font-display text-2xl md:text-3xl text-cream font-light">
            {note}
          </p>
        ))}
      </div>
      
      <p className="text-sm text-muted-foreground font-body max-w-xs mx-auto leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export default function FragranceNotesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const fragranceNotes = [
    {
      title: 'Top Notes',
      notes: ['Bergamot', 'White Tea'],
      description: 'A fresh, invigorating opening that captures the first light of dawn over ancient tea gardens.'
    },
    {
      title: 'Heart Notes',
      notes: ['Jasmine', 'Oolong'],
      description: 'The soul of the fragrance—floral elegance intertwined with the rich, fermented depth of rare tea leaves.'
    },
    {
      title: 'Base Notes',
      notes: ['Sandalwood', 'Amber'],
      description: 'A warm, lingering embrace that grounds the composition in timeless luxury and sensuality.'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background opacity-50" />
      
      {/* Content */}
      <div className="container relative z-10 px-4">
        {/* Section header */}
        <div 
          className={`text-center mb-20 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-xs tracking-[0.4em] text-muted-foreground uppercase font-body mb-4">
            The Composition
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream font-light">
            Fragrance <span className="text-gradient-gold">Notes</span>
          </h2>
        </div>

        {/* Notes grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {fragranceNotes.map((note, index) => (
            <NoteCard
              key={note.title}
              {...note}
              delay={index * 200}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Decorative line */}
        <div 
          className={`w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-20 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}
        />
      </div>
    </section>
  );
}