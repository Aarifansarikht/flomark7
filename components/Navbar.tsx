'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Products', href: '/products' },
    { name: 'Projects', href: '/projects' },
    { name: 'Certificates', href: '/about#certificates' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50">
        <div className="bg-[#e8ecef]/80 backdrop-blur-xl rounded-[2rem] px-4 py-2 md:px-6 md:py-3 flex items-center justify-between shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/40">
          <div className="flex items-center gap-6 hidden lg:flex">
            <Link href="/about" className="text-xs font-bold tracking-widest uppercase text-gray-600 hover:text-black transition-colors">About</Link>
            <Link href="/products" className="text-xs font-bold tracking-widest uppercase text-gray-600 hover:text-black transition-colors">Products</Link>
            <Link href="/projects" className="text-xs font-bold tracking-widest uppercase text-gray-600 hover:text-black transition-colors">Projects</Link>
          </div>
          
          <Link href="/" className="text-xl md:text-2xl font-bold tracking-widest absolute left-1/2 -translate-x-1/2 font-display">
            FLOMARK
          </Link>

          <div className="flex items-center gap-6 hidden lg:flex">
            <Link href="/about#certificates" className="text-xs font-bold tracking-widest uppercase text-gray-600 hover:text-black transition-colors">Certificates</Link>
            <Link href="/contact" className="text-xs font-bold tracking-widest uppercase text-gray-600 hover:text-black transition-colors">Contact</Link>
            <div className="flex items-center gap-2 ml-2">
               <Link href="/contact" className="bg-black text-white px-5 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-gray-800 transition-colors">
                 Inquiry
               </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(true)}
            className="lg:hidden ml-auto bg-black text-white p-2 rounded-full hover:bg-gray-800 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Full Screen Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-[#e8ecef] flex flex-col"
          >
            {/* Mobile Menu Header */}
            <div className="flex items-center justify-between p-6 pt-8">
              <Link href="/" onClick={() => setIsOpen(false)} className="text-2xl font-bold tracking-widest font-display">
                FLOMARK
              </Link>
              <button 
                onClick={() => setIsOpen(false)}
                className="bg-black text-white p-2 rounded-full hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Menu Links */}
            <div className="flex-1 flex flex-col justify-center px-8 gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
                >
                  <Link 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl sm:text-5xl font-display font-bold uppercase tracking-tighter text-gray-900 hover:text-gray-500 transition-colors block"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Mobile Menu Footer */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="p-8 pb-12"
            >
              <Link 
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full bg-black text-white px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-gray-800 transition-colors flex justify-center"
              >
                Send Inquiry
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
