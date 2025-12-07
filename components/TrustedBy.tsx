import React from 'react';
import { LayoutGrid, Hexagon, Triangle, Circle, Box, Layers, Command, Cpu } from 'lucide-react';

const TrustedBy: React.FC = () => {
  const logos = [
    { icon: LayoutGrid, name: "TechFlow" },
    { icon: Hexagon, name: "BlockSecure" },
    { icon: Triangle, name: "Vercel" },
    { icon: Circle, name: "CircleUI" },
    { icon: Box, name: "Dropbox" },
    { icon: Layers, name: "StackOverflow" },
    { icon: Command, name: "CmdCorp" },
    { icon: Cpu, name: "IntelCore" },
  ];

  return (
    <section className="py-12 bg-dark-900 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Dipercaya oleh 500+ perusahaan inovatif</p>
      </div>
      
      <div className="relative flex overflow-hidden">
        {/* Dual list for seamless infinite scroll */}
        <div className="flex animate-marquee min-w-full shrink-0 items-center justify-around gap-16 px-8">
          {logos.map((logo, idx) => (
            <div key={idx} className="flex items-center gap-3 text-gray-500 hover:text-white transition-colors cursor-pointer">
              <logo.icon className="w-8 h-8" />
              <span className="text-xl font-bold font-sans">{logo.name}</span>
            </div>
          ))}
        </div>
        <div className="flex animate-marquee min-w-full shrink-0 items-center justify-around gap-16 px-8" aria-hidden="true">
          {logos.map((logo, idx) => (
            <div key={`dup-${idx}`} className="flex items-center gap-3 text-gray-500 hover:text-white transition-colors cursor-pointer">
              <logo.icon className="w-8 h-8" />
              <span className="text-xl font-bold font-sans">{logo.name}</span>
            </div>
          ))}
        </div>
        
        {/* Gradients to fade edges */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-dark-900 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-dark-900 to-transparent z-10 pointer-events-none"></div>
      </div>
    </section>
  );
};

export default TrustedBy;