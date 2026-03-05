'use client';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';

const projects = [
  { name: "Barwa Labour Accommodation", location: "Qatar", image: "https://picsum.photos/seed/proj1/800/1000" },
  { name: "Qatar Free Zone CP22", location: "Qatar", image: "https://picsum.photos/seed/proj2/800/1000" },
  { name: "LULU Hypermarket", location: "Qatar", image: "https://picsum.photos/seed/proj3/800/1000" },
  { name: "SABIC Housing Project", location: "Saudi Arabia", image: "https://picsum.photos/seed/proj4/800/1000" },
  { name: "Sofitel Hotel Project", location: "Saudi Arabia", image: "https://picsum.photos/seed/proj5/800/1000" },
  { name: "Venan Residential Project", location: "Jeddah", image: "https://picsum.photos/seed/proj6/800/1000" },
  { name: "Mahindra Luminare", location: "India", image: "https://picsum.photos/seed/proj7/800/1000" },
];

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);

  return (
    <section id="projects" className="py-16 md:py-32 bg-[#111] text-white rounded-t-[3rem] -mt-8 relative z-30">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <h2 className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-6 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-gray-700"></span>
              Global Reach
            </h2>
            <h3 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold font-display uppercase tracking-tighter leading-[0.85]">
              Major Projects <br/> <span className="font-serif italic font-light lowercase text-gray-400 tracking-normal text-2xl sm:text-4xl md:text-6xl lg:text-7xl">& Clients</span>
            </h3>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 relative">
          {/* Left List */}
          <div className="lg:w-1/2 border-t border-white/10 flex flex-col">
            {projects.map((project, index) => (
              <div 
                key={index} 
                onMouseEnter={() => setHoveredIndex(index)}
                className="group flex flex-col py-8 border-b border-white/10 hover:bg-white/5 transition-colors px-4 -mx-4 cursor-pointer"
              >
                <h4 className={`text-xl sm:text-3xl md:text-4xl lg:text-5xl font-display uppercase tracking-tight transition-colors mb-2 ${hoveredIndex === index ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'}`}>
                  {project.name}
                </h4>
                <div className="flex items-center justify-between">
                  <p className="text-sm sm:text-lg font-serif italic text-gray-500 group-hover:text-gray-400 transition-colors">
                    {project.location}
                  </p>
                  <ArrowRight className={`w-6 h-6 transition-all duration-300 ${hoveredIndex === index ? 'text-white rotate-0' : 'text-gray-700 -rotate-45 group-hover:text-gray-400'}`} />
                </div>
              </div>
            ))}
          </div>

          {/* Right Image Reveal */}
          <div className="lg:w-1/2 hidden lg:block sticky top-32 h-[600px] rounded-[2rem] overflow-hidden border border-white/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={hoveredIndex}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image 
                  src={projects[hoveredIndex].image} 
                  alt={projects[hoveredIndex].name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                
                {/* Image Overlay Info */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="absolute bottom-8 left-8 right-8 bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10"
                >
                  <p className="text-xs font-bold tracking-widest uppercase text-gray-300 mb-2">Featured Project</p>
                  <p className="text-2xl font-display font-bold text-white">{projects[hoveredIndex].name}</p>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
