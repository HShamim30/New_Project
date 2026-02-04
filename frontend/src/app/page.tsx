import { Hero } from '../components/hero';
import { Features } from '../components/features';
import { GrowthSection } from '../components/growth-section';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <Features />
      <GrowthSection />
    </main>
  );
}
