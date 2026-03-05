'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Plus, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const categories = [
  "All",
  "Indoor Drainage",
  "Gratings",
  "Roof Drains",
  "Floor Drains",
  "Area / Parking Drains",
  "Cleanouts",
  "Stainless Steel Drains",
  "Linear and Shower Drains"
];

const products = [
  { id: 1, code: 'FM-203-CI', name: 'Cast Iron Indoor Drain', category: 'Indoor Drainage', image: 'https://picsum.photos/seed/drain1/600/800' },
  { id: 2, code: 'FM-302-CA', name: 'Aluminum Floor Drain', category: 'Floor Drains', image: 'https://picsum.photos/seed/drain2/600/800' },
  { id: 3, code: 'CCG', name: 'Cast Cover Grating', category: 'Gratings', image: 'https://picsum.photos/seed/drain3/600/800' },
  { id: 4, code: 'FM-4010-RD6', name: 'Roof Drain Dome', category: 'Roof Drains', image: 'https://picsum.photos/seed/drain4/600/800' },
  { id: 5, code: 'FM-3514-PS6', name: 'Parking Area Drain', category: 'Area / Parking Drains', image: 'https://picsum.photos/seed/drain5/600/800' },
  { id: 6, code: 'FM-1114-6S', name: 'Cleanout with Brass Plug', category: 'Cleanouts', image: 'https://picsum.photos/seed/drain6/600/800' },
  { id: 7, code: 'FM-201-ABS', name: 'ABS Shower Drain', category: 'Linear and Shower Drains', image: 'https://picsum.photos/seed/drain7/600/800' },
  { id: 8, code: 'Ablution', name: 'Premium Ablution Grating', category: 'Gratings', image: 'https://picsum.photos/seed/drain8/600/800' },
  { id: 9, code: 'FM-303-CA', name: 'Aluminum Floor Drain', category: 'Floor Drains', image: 'https://picsum.photos/seed/drain9/600/800' },
  { id: 10, code: 'FM-204-CA', name: 'Aluminum Indoor Drain', category: 'Indoor Drainage', image: 'https://picsum.photos/seed/drain10/600/800' },
  { id: 11, code: 'FM-4020-S6', name: 'Roof Drain Dome', category: 'Roof Drains', image: 'https://picsum.photos/seed/drain11/600/800' },
  { id: 12, code: 'CI Gratings', name: 'Cast Iron Grating', category: 'Gratings', image: 'https://picsum.photos/seed/drain12/600/800' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }
};

interface ProductsProps {
  limit?: number;
}

export default function Products({ limit }: ProductsProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory || (activeCategory === 'Stainless Steel Drains' && p.category === 'Stainless Steel Drains and Cleanouts'));

  const displayedProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;

  return (
    <section id="products" className="py-16 md:py-32 bg-[#e8ecef]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-6 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-gray-400"></span>
              {limit ? "New Arrival" : "Our Collection"}
            </h2>
            <h3 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-display uppercase tracking-tighter text-gray-900 leading-[0.85]">
              {limit ? (
                <>Premium Products <br/> <span className="font-serif italic font-light lowercase text-gray-500 tracking-normal text-2xl sm:text-4xl md:text-5xl lg:text-6xl">for your next</span> project</>
              ) : (
                <>Explore Our <br/> <span className="font-serif italic font-light lowercase text-gray-500 tracking-normal text-2xl sm:text-4xl md:text-5xl lg:text-6xl">complete</span> range</>
              )}
            </h3>
          </div>
          {limit && (
            <Link href="/products" className="group flex items-center gap-3 bg-white text-black border border-gray-200 px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-black hover:text-white transition-all duration-300 shadow-sm hover:shadow-md">
              View All
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          )}
        </div>

        {/* Filters */}
        <div className="flex overflow-x-auto pb-6 mb-8 md:mb-12 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory">
          <div className="flex sm:inline-flex gap-2 sm:p-1.5 sm:bg-white/50 sm:backdrop-blur-md sm:rounded-full sm:border sm:border-white/60 sm:shadow-sm min-w-max pr-4 sm:pr-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative snap-start px-5 py-2.5 md:px-6 md:py-3 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase transition-colors duration-300 whitespace-nowrap ${
                  activeCategory === cat 
                    ? 'text-white' 
                    : 'text-gray-600 bg-white sm:bg-transparent border border-gray-200 sm:border-transparent hover:text-gray-900 shadow-sm sm:shadow-none'
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="activeCategoryTab"
                    className="absolute inset-0 bg-black rounded-full shadow-md"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          layout 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[250px] sm:auto-rows-[350px] md:auto-rows-[400px]"
        >
          <AnimatePresence mode="popLayout">
            {displayedProducts.map((product, i) => (
              <motion.div
                layout
                variants={itemVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                key={product.id}
                className={`group relative rounded-[2rem] overflow-hidden bg-white cursor-pointer shadow-sm hover:shadow-2xl transition-shadow duration-500 ${i % 6 === 0 ? 'md:col-span-2 md:row-span-2' : i % 6 === 3 ? 'md:col-span-2' : ''}`}
              >
                <div className="absolute inset-0 bg-gray-100/50 mix-blend-multiply z-10 group-hover:opacity-0 transition-opacity duration-500" />
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                
                {/* Top Badges */}
                <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
                  <span className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase text-gray-900 shadow-sm transform -translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                    {product.category.split(' ')[0]}
                  </span>
                  <button className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-colors shadow-sm transform -translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>

                {/* Bottom Info Bar */}
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-5 flex items-center justify-between transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-75 shadow-lg">
                    <div>
                      <p className="text-sm font-bold text-gray-900 mb-1">{product.name}</p>
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{product.code}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                      <Plus className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
