import Navbar from '@/components/Navbar';
import Projects from '@/components/Projects';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#e8ecef] selection:bg-black selection:text-white">
      <Navbar />
      <PageHeader 
        title="Major Projects"
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects' }]}
        bgImage="https://picsum.photos/seed/projectsbg/1920/1080"
      />
      <div className="pt-8 bg-[#111]">
        <Projects />
      </div>
      <Footer />
    </main>
  );
}
