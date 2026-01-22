import HeroSection from '@/components/landing/HeroSection';
import FragranceNotesSection from '@/components/landing/FragranceNotesSection';
import BrandStorySection from '@/components/landing/BrandStorySection';
import IngredientsSection from '@/components/landing/IngredientsSection';
import CTASection from '@/components/landing/CTASection';
import Footer from '@/components/landing/Footer';

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <HeroSection />
      <FragranceNotesSection />
      <BrandStorySection />
      <IngredientsSection />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;