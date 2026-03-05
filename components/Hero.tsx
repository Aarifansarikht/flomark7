import Image from 'next/image';
import { Play, ArrowDownRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-0 overflow-hidden bg-[#e8ecef]">
      {/* Massive Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0 opacity-40">
        <h1 className="text-[18vw] font-display font-bold uppercase tracking-tighter text-gray-300 leading-[0.75] whitespace-nowrap">
          FLOMARK
        </h1>
      </div>
      
      <div className="z-10 text-center w-full px-4 flex flex-col items-center relative mt-12 md:mt-24">
        <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-[7.5rem] font-bold tracking-tighter uppercase text-gray-900 leading-[0.85] mb-6 font-display mix-blend-overlay">
          Premium Drainage <br /> 
          <span className="font-serif italic font-light lowercase text-gray-600 tracking-normal text-2xl sm:text-4xl md:text-6xl lg:text-[6rem]">solutions for</span> <br /> 
          Every Project
        </h2>
        
        <div className="flex items-center gap-6 mt-8 mb-12">
          <a href="/products" className="group flex items-center gap-3 bg-black text-white px-6 py-3 md:px-8 md:py-4 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase hover:bg-gray-800 transition-all duration-300 hover:pr-6">
            Explore Products
            <ArrowDownRight className="w-4 h-4 group-hover:rotate-[-45deg] transition-transform duration-300" />
          </a>
        </div>
      </div>

      {/* Center Image / Model */}
      <div className="relative w-full max-w-3xl h-[40vh] sm:h-[55vh] md:h-[65vh] mt-auto z-20 flex justify-center items-end">
         <div className="relative w-full h-full">
           <Image 
             src="https://picsum.photos/seed/industrial_worker/800/1000"
             alt="Flomark Professional"
             fill
             className="object-contain object-bottom drop-shadow-2xl"
             priority
           />
         </div>
      </div>

      {/* Floating Elements - Left */}
      <div className="absolute left-6 md:left-12 bottom-12 md:bottom-32 max-w-[280px] z-30 hidden lg:block">
        <p className="text-xs text-gray-800 leading-relaxed font-medium uppercase tracking-widest mb-4">
          [ Est. 1993 ]
        </p>
        <p className="text-sm text-gray-600 leading-relaxed font-serif italic">
          100% In-house production with professional management & engineers ensuring strict quality control.
        </p>
      </div>

      {/* Floating Elements - Right */}
      <div className="absolute right-6 md:right-12 bottom-12 md:bottom-32 z-30 hidden lg:block">
        <div className="relative w-48 h-64 md:w-56 md:h-72 rounded-t-full rounded-b-full overflow-hidden shadow-2xl group cursor-pointer border-4 border-white/40">
          <Image src="https://picsum.photos/seed/factory_video/400/600" alt="Factory" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/40 transition-colors duration-500">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Play className="w-5 h-5 text-white fill-white ml-1" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
