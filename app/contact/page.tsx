import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Mail, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#e8ecef] selection:bg-black selection:text-white flex flex-col">
      <Navbar />
      <PageHeader 
        title="Contact Us"
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact' }]}
        bgImage="https://picsum.photos/seed/contactbg/1920/1080"
      />
      <div className="flex-grow py-16 md:py-32">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Contact Information */}
            <div>
              <h2 className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-6 flex items-center gap-4">
                <span className="w-8 h-[1px] bg-gray-400"></span>
                Get in Touch
              </h2>
              <h3 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-8 leading-[0.85]">
                Let's Build <br/>
                <span className="font-serif italic font-light lowercase text-gray-500 tracking-normal text-2xl sm:text-4xl md:text-5xl">together</span>
              </h3>
              <p className="text-lg sm:text-xl font-medium text-gray-600 mb-12">
                We would love to hear from you. Reach out to us for any inquiries, custom solutions, or to request a catalogue.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                    <Mail className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-widest text-gray-900 uppercase mb-2">Email Us</h4>
                    <a href="mailto:ghanindl@gmail.com" className="block text-lg font-serif italic text-gray-600 hover:text-black transition-colors">ghanindl@gmail.com</a>
                    <a href="mailto:info@flomark.in" className="block text-lg font-serif italic text-gray-600 hover:text-black transition-colors">info@flomark.in</a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                    <MapPin className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-widest text-gray-900 uppercase mb-2">Head Office</h4>
                    <p className="text-lg font-serif italic text-gray-600 leading-relaxed max-w-xs">
                      30/31, Deputy Ganj, Near Gol Kothi, Moradabad, U.P. - 244001, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                    <MapPin className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-widest text-gray-900 uppercase mb-2">Factory</h4>
                    <p className="text-lg font-serif italic text-gray-600 leading-relaxed max-w-xs">
                      Opp. Molagarh Village, Rampur Road, Moradabad, U.P. - 244001, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-6 md:p-12 rounded-[2rem] shadow-xl shadow-black/5 border border-gray-100">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-2">First Name</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-2">Last Name</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-2">Email Address</label>
                  <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-2">Subject</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all" placeholder="How can we help?" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-2">Message</label>
                  <textarea rows={5} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all resize-none" placeholder="Your message here..."></textarea>
                </div>
                <button type="button" className="w-full bg-black text-white px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-gray-800 transition-colors mt-4">
                  Send Message
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
