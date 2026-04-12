import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, Heart, Menu, X } from "lucide-react";
import MiraLuxeFooter from "./MiraLuxeFooter";
import Miraluxeheader from "./Miraluxeheader";

const MiraLuxeHome = () => {
  const [isScrolled, setIsScrolled] = useState(false);
 const navigate = useNavigate();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
const collection = ()=>{
  navigate("/miraluxe/collection");
}
  return (
    <div className="relative min-h-screen bg-[#F9F6F2] font-sans overflow-x-hidden">
      <Miraluxeheader></Miraluxeheader>

      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000"
            alt="MiraLuxe Editorial"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-black/20" />{" "}
        </div>

        <div className="relative z-10 text-center px-4">
          <span className="block text-white text-[12px] uppercase tracking-[0.6em] mb-6 animate-fade-in">
            New Collection 2026
          </span>

          <h1 className="text-white text-6xl md:text-9xl font-serif italic mb-8 leading-tight">
            Refining <br />
            <span className="not-italic font-light">Elegance</span>
          </h1>

          <p className="text-white/80 text-sm md:text-base max-w-lg mx-auto mb-10 font-light tracking-wide leading-relaxed">
            Discover a curated world where luxury meets minimalism. Crafted for
            those who appreciate the finer details of modern silhouettes.
          </p>

          <button onClick={collection} className="group relative px-12 py-4 bg-[#1A1A1A] text-white overflow-hidden transition-all duration-300 hover:pr-16">
            <span className="relative z-10 text-xs uppercase tracking-[0.4em] font-bold">
              Shop Now
            </span>
            <span className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">
              →
            </span>

            <div className="absolute inset-0 bg-[#9D8461] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="w-[1px] h-12 bg-white/50 relative overflow-hidden">
            <div className="w-full h-1/2 bg-white absolute top-0 animate-scroll-down" />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="relative h-[400px] bg-slate-200 group cursor-pointer overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-700"
            alt="Apparel"
          />
          <div className="absolute bottom-6 left-6 text-white text-xl font-serif">
            Women's Apparel
          </div>
        </div>
        <div className="relative h-[400px] bg-slate-200 group cursor-pointer overflow-hidden md:translate-y-12">
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-700"
            alt="Tailoring"
          />
          <div className="absolute bottom-6 left-6 text-white text-xl font-serif">
            Bespoke Tailoring
          </div>
        </div>
        <div className="relative h-[400px] bg-slate-200 group cursor-pointer overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&q=80&w=800"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-700"
            alt="Accessories"
          />
          <div className="absolute bottom-6 left-6 text-white text-xl font-serif">
            Accessories
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes scroll-down {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(200%);
          }
        }
        .animate-scroll-down {
          animation: scroll-down 2s infinite ease-in-out;
        }
        .animate-fade-in {
          animation: fadeIn 1.5s ease-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      <MiraLuxeFooter></MiraLuxeFooter>
    </div>
  );
};

export default MiraLuxeHome;
