import React, { useState, useEffect } from "react";
import { ShoppingBag, X, ArrowRight, AlertCircle } from "lucide-react";
import Miraluxeheader from "./Miraluxeheader";
import MiraLuxeFooter from "./MiraLuxeFooter";
import { useNavigate } from "react-router-dom";

const Miraluxefavorites = () => {
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("miraluxe_favs")) || [];
    setFavorites(saved);
  }, []);

  const removeFavorite = (id) => {
    const updated = favorites.filter((item) => (item._id || item.id) !== id);
    setFavorites(updated);
    localStorage.setItem("miraluxe_favs", JSON.stringify(updated));
  };

  const moveToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('miraluxe_cart')) || [];
    const itemId = item._id || item.id;
    
    const exists = cart.find(cartItem => (cartItem._id || cartItem.id) === itemId);

    if (exists) {
      exists.qty += 1;
    } else {
      const cartProduct = {
        ...item,
        qty: 1,
        userSelectedColor: item.colors?.[0] || item.color,
        userSelectedSize: item.sizes?.[0] || item.size
      };
      cart.push(cartProduct);
    }

    localStorage.setItem('miraluxe_cart', JSON.stringify(cart));
    
  
    removeFavorite(itemId);
    
    navigate('/miraluxe/cart');
  };

  return (
    <div className="bg-[#F9F6F2] min-h-screen">
      <Miraluxeheader isPageDark={true} />

      <main className="pt-32 pb-20 px-6 lg:px-16 max-w-7xl mx-auto">
        <header className="text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.5em] text-[#9D8461] mb-4 block">
            Your Selection
          </span>
          <h1 className="text-5xl font-serif italic">Wishlist</h1>
        </header>

        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {favorites.map((item) => {
              const itemId = item._id || item.id;
              const isItemOut = (item.stockQuantity || 0) <= 0;
              const displayImg = item.images ? item.images[0] : item.image;

              return (
                <div
                  key={itemId}
                  className={`group relative bg-white p-4 pb-8 border border-black/5 shadow-sm transition-all hover:shadow-xl ${isItemOut ? 'opacity-80' : ''}`}
                >
                  <button
                    onClick={() => removeFavorite(itemId)}
                    className="absolute top-6 right-6 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full hover:bg-black hover:text-white transition"
                  >
                    <X size={14} />
                  </button>

                  <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-[#EAEAEA]">
                    <img
                      src={displayImg}
                      alt={item.name}
                      className={`w-full h-full object-cover transition-all duration-700 ${isItemOut ? 'grayscale contrast-50' : 'grayscale group-hover:grayscale-0'}`}
                    />
                    
                    {isItemOut && (
                      <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center backdrop-blur-[1px]">
                         <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-white bg-black/60 px-4 py-2">
                           Sold Out
                         </span>
                      </div>
                    )}
                  </div>

                  <div className="text-center space-y-2">
                    <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold">
                      {item.name}
                    </h3>
                    
                    <p className={`text-sm font-serif italic ${isItemOut ? 'text-slate-300 line-through' : 'text-[#9D8461]'}`}>
                      {item.currency === 'NGN' ? '₦' : '$'}{Number(item.price).toLocaleString()}
                    </p>

                    {isItemOut ? (
                      <div className="mt-4 inline-flex items-center gap-2 text-[8px] uppercase tracking-[0.2em] font-bold text-red-400">
                        <AlertCircle size={10} /> Currently Unavailable
                      </div>
                    ) : (
                      <button 
                        onClick={() => moveToCart(item)}
                        className="mt-4 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] font-bold border-b border-black pb-1 hover:text-[#9D8461] hover:border-[#9D8461] transition group"
                      >
                        Move to Cart <ShoppingBag size={12} className="group-hover:scale-110 transition" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-40 border-y border-black/5">
            <p className="font-serif italic text-2xl text-slate-400 mb-8">
              Your moodboard is currently empty.
            </p>
            <button 
              onClick={() => navigate('/miraluxe/shop')}
              className="group flex items-center gap-4 mx-auto text-[10px] uppercase tracking-[0.5em] font-bold transition underline underline-offset-8 decoration-slate-200 hover:decoration-[#9D8461]"
            >
              Explore Collections
              <ArrowRight size={16} className="group-hover:translate-x-2 transition" />
            </button>
          </div>
        )}
      </main>
      
      <MiraLuxeFooter />
    </div>
  );
};

export default Miraluxefavorites;