import Image from 'next/image';
import Link from 'next/link';

interface PageHeaderProps {
  title: string;
  breadcrumb: { label: string; href: string }[];
  bgImage: string;
}

export default function PageHeader({ title, breadcrumb, bgImage }: PageHeaderProps) {
  return (
    <div className="relative h-[40vh] min-h-[300px] md:h-[50vh] md:min-h-[400px] w-full flex items-center justify-center overflow-hidden">
      <Image 
        src={bgImage} 
        alt={title} 
        fill 
        className="object-cover" 
        priority 
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 text-center text-white mt-16 px-4">
        <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tighter mb-6">
          {title}
        </h1>
        <div className="flex items-center justify-center gap-3 text-xs font-bold tracking-widest uppercase">
          {breadcrumb.map((item, index) => (
            <span key={item.href} className="flex items-center gap-3">
              {index > 0 && <span className="text-white/50">/</span>}
              <Link href={item.href} className="hover:text-gray-300 transition-colors">
                {item.label}
              </Link>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
