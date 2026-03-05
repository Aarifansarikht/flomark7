import Navbar from '@/components/Navbar';
import Products from '@/components/Products';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#e8ecef] selection:bg-black selection:text-white">
      <Navbar />
      <PageHeader 
        title="Our Products"
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }]}
        bgImage="https://picsum.photos/seed/productsbg/1920/1080"
      />
      <div className="pt-8 bg-[#e8ecef]">
        <Products />
      </div>
      <Footer />
    </main>
  );
}
