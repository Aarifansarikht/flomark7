import { Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#111] text-white pt-16 pb-8 md:pt-24 md:pb-12 relative z-30">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="md:col-span-2 lg:col-span-2">
            <h3 className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-6 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-gray-700"></span>
              Let's Talk
            </h3>
            <p className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-serif italic text-gray-300 leading-tight mb-8 max-w-lg">
              Ready to elevate your next construction project?
            </p>
            <div className="flex gap-4">
              <button className="bg-white text-black px-6 py-3 md:px-8 md:py-4 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase hover:bg-gray-200 transition-colors">
                Download Catalogue
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-6">Contact Us</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-gray-400">
                <Mail className="w-5 h-5 mt-0.5 shrink-0 text-white" />
                <div>
                  <a href="mailto:ghanindl@gmail.com" className="hover:text-white block font-medium mb-1 transition-colors">ghanindl@gmail.com</a>
                  <a href="mailto:info@flomark.in" className="hover:text-white block font-medium transition-colors">info@flomark.in</a>
                </div>
              </li>
              <li className="flex items-start gap-4 text-gray-400">
                <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-white" />
                <p className="text-sm leading-relaxed font-medium">
                  30/31, Deputy Ganj, Near Gol Kothi, Moradabad, U.P. - 244001, India
                </p>
              </li>
              <li className="flex items-start gap-4 text-gray-400">
                <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-white" />
                <p className="text-sm leading-relaxed font-medium">
                  Opp. Molagarh Village, Rampur Road, Moradabad, U.P. - 244001, India
                </p>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-6">Quick Links</h3>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="/products" className="hover:text-white transition-colors">Products</a></li>
              <li><a href="/projects" className="hover:text-white transition-colors">Projects & Clients</a></li>
              <li><a href="/about#certificates" className="hover:text-white transition-colors">Quality Certificates</a></li>
            </ul>
          </div>
        </div>

        {/* Massive Footer Text */}
        <div className="w-full overflow-hidden mb-12 border-t border-white/10 pt-12 flex justify-center items-center">
          <h2 className="text-[16vw] md:text-[14vw] xl:text-[200px] font-display font-bold tracking-tighter uppercase text-white leading-none text-center whitespace-nowrap">
            FLOMARK
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-medium text-gray-500">
          <p>&copy; {new Date().getFullYear()} FLOMARK by Ghani International Exports. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
