import React from 'react';
import { Instagram, Facebook, Twitter, ArrowUp } from 'lucide-react';

const MiraLuxeFooter = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1A1A] text-[#F9F6F2] pt-20 pb-10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Mission */}
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-serif italic mb-6">MiraLuxe</h2>
            <p className="text-xs leading-relaxed text-slate-400 uppercase tracking-widest">
              Defining the modern wardrobe through sustainable luxury and timeless silhouettes. 
              Crafted for the discerning individual.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 text-[#9D8461]">Exploration</h3>
            <ul className="space-y-4 text-sm font-light">
              <li className="hover:text-[#9D8461] transition cursor-pointer">The Collection</li>
              <li className="hover:text-[#9D8461] transition cursor-pointer">Bespoke Services</li>
              <li className="hover:text-[#9D8461] transition cursor-pointer">Journal</li>
              <li className="hover:text-[#9D8461] transition cursor-pointer">Sustainability</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 text-[#9D8461]">Concierge</h3>
            <ul className="space-y-4 text-sm font-light">
              <li className="hover:text-[#9D8461] transition cursor-pointer">Shipping & Returns</li>
              <li className="hover:text-[#9D8461] transition cursor-pointer">Size Guide</li>
              <li className="hover:text-[#9D8461] transition cursor-pointer">Contact Us</li>
              <li className="hover:text-[#9D8461] transition cursor-pointer">Care Guide</li>
            </ul>
          </div>

          {/* Newsletter / Social */}
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 text-[#9D8461]">Connect</h3>
            <div className="flex space-x-6 mb-8">
              <a href="https://www.instagram.com/dino_jnr001?igsh=MWVpemZkc3JnaHV5Yw%3D%3D&utm_source=qr" className="hover:text-[#9D8461] transition transform hover:-translate-y-1">
                <Instagram size={20} strokeWidth={1.5} />
              </a>
              <a href="https://www.facebook.com/philipadebiyi2?mibextid=wwXIfr&mibextid=wwXIfr" className="hover:text-[#9D8461] transition transform hover:-translate-y-1">
                <Facebook size={20} strokeWidth={1.5} />
              </a>
              <a href="https://x.com/dino___jnr001?s=21" className="hover:text-[#9D8461] transition transform hover:-translate-y-1">
                <Twitter size={20} strokeWidth={1.5} />
              </a>
            </div>
            <div className="relative border-b border-slate-700 pb-2">
              <input 
                type="email" 
                placeholder="JOIN THE LIST" 
                className="bg-transparent text-[10px] tracking-[0.2em] outline-none w-full placeholder:text-slate-600"
              />
              <button className="absolute right-0 text-[10px] hover:text-[#9D8461]">SIGN UP</button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] tracking-[0.2em] text-slate-500">
            © 2026 MIRALUXE. ALL RIGHTS RESERVED.
          </div>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase hover:text-[#9D8461] transition"
          >
            Back to Top 
            <span className="p-2 border border-white/10 rounded-full group-hover:border-[#9D8461]">
              <ArrowUp size={14} />
            </span>
          </button>

          <div className="flex gap-6 text-[10px] tracking-[0.2em] text-slate-500">
            <span className="cursor-pointer hover:text-white transition">PRIVACY</span>
            <span className="cursor-pointer hover:text-white transition">TERMS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MiraLuxeFooter;