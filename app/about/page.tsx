import Navbar from '@/components/Navbar';
import About from '@/components/About';
import Certifications from '@/components/Certifications';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#e8ecef] selection:bg-black selection:text-white">
      <Navbar />
      <PageHeader 
        title="About Us"
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }]}
        bgImage="https://picsum.photos/seed/aboutbg/1920/1080"
      />
      <div className="pt-8">
        <About />
        <Certifications />
      </div>
      <Footer />
    </main>
  );
}
