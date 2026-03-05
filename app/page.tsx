import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Products from '@/components/Products';
import Projects from '@/components/Projects';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-black selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Products limit={6} />
      <Projects />
      <Footer />
    </main>
  );
}
