import React from 'react';
import { ArrowRight } from 'lucide-react';
import Miraluxeheader from './Miraluxeheader';
import MiraLuxeFooter from './MiraLuxeFooter';

const MiraLuxeAbout = () => {
  return (
    
    <div className="bg-[#F9F6F2] text-[#1A1A1A]">
        <Miraluxeheader></Miraluxeheader>
      {/* --- Header Section --- */}
      <section className="pt-32 pb-20 px-6 lg:px-12 text-center">
        <span className="text-[10px] uppercase tracking-[0.5em] text-[#9D8461] mb-4 block">
          Our Heritage
        </span>
        <h1 className="text-5xl md:text-7xl font-serif italic mb-12">
          The Art of <br /> Timeless Tailoring
        </h1>
      </section>

      {/* --- Image Split Section --- */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-[600px]">
        <div className="bg-slate-200">
          <img 
            src="https://images.unsplash.com/photo-1558603668-6570496b66f8?auto=format&fit=crop&q=80&w=1000" 
            alt="Craftsmanship" 
            className="w-full h-full object-cover grayscale"
          />
        </div>
        <div className="flex flex-col justify-center px-12 lg:px-24 py-20 bg-white">
          <h2 className="text-2xl font-serif mb-6 italic">The MiraLuxe Vision</h2>
          <p className="text-sm leading-relaxed text-slate-600 mb-8 font-light">
            Founded in 2024, MiraLuxe was born from a desire to strip away the noise of fast fashion. 
            We believe that clothing should be a permanent investment, not a temporary trend. 
            Every stitch is a conversation between heritage techniques and modern silhouettes.
          </p>
          <div className="h-[1px] w-20 bg-[#9D8461]" />
        </div>
      </section>

      {/* --- The Philosophy (Three Pillars) --- */}
      <section className="py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="text-center">
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-4">Quality</h3>
            <p className="text-xs text-slate-500 leading-loose">
              We source only the finest natural fibers—organic cotton, ethically harvested silk, and Grade-A cashmere.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-4">Ethics</h3>
            <p className="text-xs text-slate-500 leading-loose">
              Our ateliers are based in regions with rich textile histories, ensuring fair wages and artisanal preservation.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-4">Design</h3>
            <p className="text-xs text-slate-500 leading-loose">
              Minimalism is not about less; it’s about the perfect amount. Our designs focus on fit and movement.
            </p>
          </div>
        </div>
      </section>

      {/* --- Full Width Image Quote --- */}
      <section className="relative h-[500px] flex items-center justify-center">
        <img 
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1500" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
          alt="Studio View"
        />
        <div className="relative z-10 text-center text-white px-4">
          <blockquote className="text-3xl md:text-5xl font-serif italic max-w-4xl mx-auto leading-tight">
            "Luxury is not about being noticed, it's about being remembered."
          </blockquote>
          <p className="mt-8 text-[10px] uppercase tracking-[0.4em] font-light">
            — MiraLuxe Philosophy
          </p>
        </div>
      </section>

      {/* --- CTA Section --- */}
      <section className="py-32 text-center">
        <h2 className="text-3xl font-serif mb-10 italic">Ready to see the collection?</h2>
        <button className="inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.5em] font-bold hover:text-[#9D8461] transition group">
          Browse the shop 
          <ArrowRight size={16} className="group-hover:translate-x-2 transition" />
        </button>
      </section>
      <MiraLuxeFooter></MiraLuxeFooter>
    </div>
  );
};

export default MiraLuxeAbout;