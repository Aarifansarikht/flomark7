export default function Certifications() {
  const certs = [
    { id: '9001:2015', name: 'Quality Management', desc: 'Ensuring strict quality control and high manufacturing standards across all our drainage products.' },
    { id: '14001:2015', name: 'Environmental Management', desc: 'Commitment to sustainable, eco-friendly processes and minimizing our environmental footprint.' },
    { id: '45001:2018', name: 'Occupational Health & Safety', desc: 'Providing a safe, secure, and healthy workplace for all our engineers and employees.' }
  ];

  return (
    <section className="py-16 md:py-32 bg-[#111] text-white relative z-30 rounded-t-[3rem] -mt-8">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-6 flex items-center justify-center gap-4">
            <span className="w-8 h-[1px] bg-gray-700"></span>
            Our Standards
            <span className="w-8 h-[1px] bg-gray-700"></span>
          </h2>
          <h3 className="text-3xl sm:text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter">
            ISO <span className="font-serif italic font-light lowercase text-gray-400 tracking-normal">Certifications</span>
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certs.map(cert => (
            <div key={cert.id} className="bg-white/5 border border-white/10 p-6 sm:p-10 md:p-12 rounded-[2rem] hover:bg-white/10 transition-colors group cursor-default">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white text-black rounded-full flex items-center justify-center font-display font-bold text-xl sm:text-2xl mb-8 group-hover:scale-110 transition-transform duration-500">
                ISO
              </div>
              <h4 className="text-2xl sm:text-3xl font-display font-bold mb-3">{cert.id}</h4>
              <p className="text-[10px] sm:text-xs font-bold tracking-widest text-gray-400 uppercase mb-6">{cert.name}</p>
              <p className="text-gray-400 font-medium leading-relaxed font-serif italic text-base sm:text-lg">
                "{cert.desc}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
