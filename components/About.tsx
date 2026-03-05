export default function About() {
  return (
    <section id="about" className="py-16 md:py-32 bg-white relative z-30 rounded-t-[3rem] -mt-8">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Sticky Column */}
          <div className="lg:w-5/12">
            <div className="sticky top-32">
              <h2 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-6 flex items-center gap-4">
                <span className="w-8 h-[1px] bg-gray-300"></span>
                About Flomark
              </h2>
              <p className="text-3xl sm:text-5xl md:text-6xl font-display uppercase leading-[0.9] tracking-tighter text-gray-900 mb-6">
                Manufacturing <br/> Excellence <br/> 
                <span className="font-serif italic text-gray-500 lowercase tracking-normal text-2xl sm:text-4xl md:text-5xl">since 1993</span>
              </p>
              <div className="w-24 h-24 rounded-full border border-gray-200 flex items-center justify-center text-center p-4 mt-12 hidden lg:flex">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 leading-tight">Scroll<br/>Down</span>
              </div>
            </div>
          </div>

          {/* Right Scrolling Content */}
          <div className="lg:w-7/12 space-y-24 pt-4 lg:pt-12">
            
            <div className="relative">
              <h3 className="text-xs font-bold tracking-widest text-gray-900 uppercase mb-6 absolute -left-4 md:-left-12 top-2 -rotate-90 origin-bottom-left hidden md:block">Who We Are</h3>
              <h3 className="text-xs font-bold tracking-widest text-gray-900 uppercase mb-6 md:hidden">Who We Are</h3>
              <p className="text-lg sm:text-2xl md:text-3xl lg:text-4xl text-gray-800 leading-tight font-serif">
                We are a manufacturing & exporting company located in Moradabad (U.P.), India. We have been serving national & international construction communities for over <span className="italic text-black">30 years</span> with quality drainage products, water line fittings & bathroom accessories.
              </p>
            </div>

            <div className="relative">
              <h3 className="text-xs font-bold tracking-widest text-gray-900 uppercase mb-6 absolute -left-4 md:-left-12 top-2 -rotate-90 origin-bottom-left hidden md:block">What We Do</h3>
              <h3 className="text-xs font-bold tracking-widest text-gray-900 uppercase mb-6 md:hidden">What We Do</h3>
              <p className="text-base sm:text-xl md:text-2xl text-gray-600 leading-relaxed font-medium mb-8">
                We manufacture cast iron, Nickel Bronze, Stainless Steel, Brass, Aluminum & ABS drainage products. Available finishes include Epoxy Coating, Powder Coating, Galvanizing, Mirror Buffing, Matt Buffing, PVD Coating and Acid Pickling.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {['Cast Iron', 'Nickel Bronze', 'Stainless Steel', 'Brass', 'Aluminum', 'ABS'].map((material) => (
                  <div key={material} className="py-4 border-t border-gray-200 text-sm font-bold tracking-widest uppercase text-gray-900">
                    {material}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
