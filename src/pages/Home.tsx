import { Nav } from '../components/Nav';
import { Hero } from '../components/Hero';
import { Features } from '../components/Features';
import { Gallery } from '../components/Gallery';
import { Booking } from '../components/Booking';
import { Stats } from '../components/Stats';
import { Footer } from '../components/Footer';

export function Home() {
  return (
    <div className="bg-bg text-ink">
      <Nav />
      <main>
        <Hero />
        <Features />
        <Gallery />
        <Booking />
        <Stats />
      </main>
      <Footer />
    </div>
  );
}
