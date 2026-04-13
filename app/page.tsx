import { Navbar } from '@/components/navbar';
import { HeroSection } from '@/components/hero-section';
import { MarqueeStrip } from '@/components/marquee-strip';
import { AboutSection } from '@/components/about-section';
import { HowWeWorkSection } from '@/components/how-we-work-section';
import { FeaturesSection } from '@/components/portfolio-section';
import { TestimonialsSection } from '@/components/testimonials-section';
import { FaqSection } from '@/components/faq-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="bg-white overflow-x-hidden min-h-screen">
      <Navbar />
      <HeroSection />
      <MarqueeStrip />
      <AboutSection />
      <HowWeWorkSection />
      <FeaturesSection />
      <TestimonialsSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
