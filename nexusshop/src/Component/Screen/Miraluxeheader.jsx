import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // Ensure react-router-dom is installed
import { ShoppingBag, Heart, Menu, Search, X } from "lucide-react";

const Miraluxeheader = ({ isPageDark = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "The Collection", path: "/miraluxe/collection" },
    { name: "About MiraLuxe", path: "/miraluxe/aboutus" },
    { name: "Contact", path: "/miraluxe/contact" },
  ];

  const activeColor =
    isScrolled || isPageDark ? "text-[#1A1A1A]" : "text-[#F9F6F2]";
  const headerBg = isScrolled
    ? "bg-white/80 backdrop-blur-lg border-b border-black/5"
    : "bg-transparent";

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-[100] transition-all duration-700 px-8 lg:px-16 py-6 flex justify-between items-center ${headerBg}`}
      >
        <div className={`hidden lg:block flex-1 ${activeColor}`}>
          <button className="flex items-center gap-2 group">
            <Search
              size={16}
              strokeWidth={1.5}
              className="group-hover:text-[#9D8461] transition"
            />
            <span className="text-[9px] uppercase tracking-[0.3em] font-light">
              Search
            </span>
          </button>
        </div>

        {/* Center: Brand Logo */}
        <div
          className={`flex-1 text-center transition-transform duration-500 ${isScrolled ? "scale-90" : "scale-100"}`}
        >
          <Link to="/">
            <h1
              className={`text-2xl md:text-3xl font-serif italic tracking-tighter font-bold ${activeColor}`}
            >
              MiraLuxe
            </h1>
          </Link>
        </div>

        <div
          className={`flex-1 flex justify-end items-center gap-8 ${activeColor}`}
        >
          <div className="flex items-center gap-5">
            <Link to="/miraluxe/favorite" className="relative group">
              <Heart
                size={18}
                strokeWidth={1.2}
                className="group-hover:text-[#9D8461] transition"
              />
              <span className="absolute -top-2 -right-2 bg-[#9D8461] text-white text-[7px] w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>

            <Link to="/miraluxe/cart" className="relative group">
              <ShoppingBag
                size={18}
                strokeWidth={1.2}
                className="group-hover:text-[#9D8461] transition"
              />
              <span className="absolute -top-2 -right-2 bg-[#1A1A1A] text-white text-[7px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                0
              </span>
            </Link>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center gap-3 group ml-4 outline-none"
            >
              <span className="hidden lg:block text-[9px] uppercase tracking-[0.3em] font-bold group-hover:text-[#9D8461] transition">
                Menu
              </span>
              <Menu
                size={20}
                strokeWidth={1.5}
                className="cursor-pointer group-hover:text-[#9D8461] transition"
              />
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed top-0 right-0 h-full z-[120] bg-white shadow-[-20px_0_60px_rgba(0,0,0,0.05)] transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] 
        ${isMenuOpen ? "translate-x-0" : "translate-x-full"} 
        w-full md:w-[40vw] lg:w-[30vw]`}
      >
        <div className="flex flex-col h-full p-12 lg:p-16">
          <div className="flex justify-between items-center mb-20">
            <span className="text-[8px] uppercase tracking-[0.5em] text-slate-400 font-bold">
              Navigation
            </span>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="group flex items-center gap-2 outline-none"
            >
              <span className="text-[8px] uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity">
                Close
              </span>
              <X size={20} strokeWidth={1} className="text-black" />
            </button>
          </div>

          <ul className="space-y-8 flex-1">
            {menuItems.map((item, idx) => (
              <li key={item.name} className="overflow-hidden group">
                <Link
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-xl lg:text-2xl font-serif italic hover:text-[#9D8461] transition-all duration-500 block ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="border-t border-black/5 pt-10">
            <p className="text-[9px] uppercase tracking-[0.4em] font-bold mb-4">
              Follow the House
            </p>
            <div className="flex gap-6 text-[9px] uppercase tracking-widest text-slate-400">
              <span className="hover:text-black cursor-pointer transition">
                Instagram
              </span>
              <span className="hover:text-black cursor-pointer transition">
                Pinterest
              </span>
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/10 backdrop-blur-[2px] z-[110] transition-opacity duration-700"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Miraluxeheader;
