import React, { useState, useEffect } from "react";
import Miraluxeheader from "./Miraluxeheader";
import MiraLuxeFooter from "./MiraLuxeFooter";
import { Minus, Plus, ArrowRight, Trash2, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";


const Miraluxecart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("miraluxe_cart")) || [];
    setCartItems(savedCart);
  }, []);

  const syncCart = (newCart) => {
    setCartItems(newCart);
    localStorage.setItem("miraluxe_cart", JSON.stringify(newCart));
  };

  const handleNavigateToDetail = (item) => {
    localStorage.setItem("miraluxe_current_product", JSON.stringify(item));
    navigate("/miraluxe/productdetails");
  };

  const updateQuantity = (e, id, delta) => {
    e.stopPropagation();
    const updatedCart = cartItems.map((item) => {
      if (item._id === id) {
        const newQty = Math.max(1, item.qty + delta);
        const maxStock = item.quantity || 0;
        if (newQty <= maxStock) {
          return { ...item, qty: newQty };
        } else {
          alert(`Only ${maxStock} units available.`);
          return item;
        }
      }
      return item;
    });
    syncCart(updatedCart);
  };

  const removeItem = (e, id) => {
    e.stopPropagation();
    const filteredCart = cartItems.filter((item) => item._id !== id);
    syncCart(filteredCart);
  };

  const subtotal = cartItems.reduce((acc, item) => {
    const isOutOfStock = (item.quantity || 0) <= 0;
    return !isOutOfStock ? acc + Number(item.price) * item.qty : acc;
  }, 0);

  const hasOutOfStockItems = cartItems.some(
    (item) => (item.quantity || 0) <= 0,
  );

  return (
    <div className="bg-[#F9F6F2] min-h-screen flex flex-col">
      <Miraluxeheader isPageDark={true} />

      <main className="flex-1 pt-32 pb-20 px-6 lg:px-16 max-w-7xl mx-auto w-full">
        <header className="mb-16">
          <h1 className="text-4xl font-serif italic mb-2">Your Cart</h1>
          <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">
            {cartItems.length} styles selected
          </p>
        </header>

        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8 space-y-6">
              {cartItems.map((item) => {
                const isItemOut = (item.quantity || 0) <= 0;

                return (
                  <div
                    key={item._id}
                    onClick={() => handleNavigateToDetail(item)}
                    className={`group flex flex-col md:flex-row gap-8 p-6 bg-white border border-black/5 items-center md:items-start transition-all duration-300 cursor-pointer hover:shadow-md hover:border-[#9D8461]/30 ${isItemOut ? "opacity-50" : "opacity-100"}`}
                  >
                    {/* Product Image */}
                    <div className="relative w-32 aspect-[3/4] overflow-hidden shadow-sm">
                      <img
                        src={item.images ? item.images[0] : item.image}
                        alt={item.name}
                        className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${isItemOut ? "grayscale contrast-75" : "grayscale group-hover:grayscale-0"}`}
                      />
                      {isItemOut && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <span className="text-[8px] uppercase tracking-[0.3em] font-bold text-white border border-white/50 px-2 py-1 backdrop-blur-sm">
                            Sold Out
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col justify-between h-full w-full">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-sm uppercase tracking-widest font-bold text-[#1A1A1A] group-hover:text-[#9D8461] transition-colors mb-1">
                            {item.name}
                          </h3>
                          <p className="text-[10px] text-slate-400 uppercase tracking-tighter">
                            Size: {item.userSelectedSize || "N/A"} — Color:{" "}
                            {item.userSelectedColor || "N/A"}
                          </p>
                          {isItemOut && (
                            <p className="text-[9px] text-red-600 uppercase tracking-widest font-bold mt-2 flex items-center gap-1">
                              <AlertCircle size={10} /> Not available
                            </p>
                          )}
                        </div>
                        <p
                          className={`text-sm font-serif italic ${isItemOut ? "line-through text-slate-300" : "text-black"}`}
                        >
                          {isItemOut
                            ? "—"
                            : `${item.currency === "NGN" ? "₦" : "$"}${(Number(item.price) * item.qty).toLocaleString()}`}
                        </p>
                      </div>

                      <div className="flex justify-between items-center mt-6">
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className={`flex items-center border border-black/10 bg-white ${isItemOut ? "opacity-20 pointer-events-none" : ""}`}
                        >
                          <button
                            onClick={(e) => updateQuantity(e, item._id, -1)}
                            className="p-2 px-4 hover:bg-slate-50 transition"
                            disabled={item.qty <= 1 || isItemOut}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-4 text-xs font-semibold w-8 text-center">
                            {item.qty}
                          </span>
                          <button
                            onClick={(e) => updateQuantity(e, item._id, 1)}
                            className="p-2 px-4 hover:bg-slate-50 transition"
                            disabled={isItemOut}
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button
                          onClick={(e) => removeItem(e, item._id)}
                          className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-slate-400 hover:text-red-800 transition group/btn"
                        >
                          <Trash2
                            size={14}
                            className="group-hover/btn:scale-110 transition"
                          />{" "}
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            <div className="lg:col-span-4">
              <div className="bg-white p-8 border border-black/5 shadow-xl sticky top-32">
                <h2 className="text-[11px] uppercase tracking-[0.4em] font-bold mb-8 border-b border-black/5 pb-4 text-[#9D8461]">
                  Order Summary
                </h2>
                <div className="space-y-4 mb-8 text-[10px] uppercase tracking-widest text-slate-500">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-black">
                      ₦{subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2 border-t border-black/5">
                    <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-black">
                      Grand Total
                    </span>
                    <span className="text-2xl font-serif italic text-black">
                      ₦{subtotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                  disabled={hasOutOfStockItems || cartItems.length === 0}
                  onClick={() => navigate("/miraluxe/checkout")}
                  className={`w-full py-5 flex items-center justify-center gap-4 transition-all duration-500
                    ${
                      hasOutOfStockItems || cartItems.length === 0
                        ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                        : "bg-[#1A1A1A] text-white hover:bg-[#9D8461]"
                    }`}
                >
                  <span className="text-[10px] uppercase tracking-[0.4em] font-bold">
                    {hasOutOfStockItems
                      ? "Clear cart to proceed"
                      : "Proceed to Checkout"}
                  </span>
                  {!hasOutOfStockItems && <ArrowRight size={14} />}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-40">
            <p className="font-serif italic text-2xl text-slate-400 mb-8">
              Your cart is as light as silk.
            </p>
            <button
              onClick={() => navigate("/miraluxe/shop")}
              className="text-[10px] uppercase tracking-[0.5em] font-bold underline underline-offset-8"
            >
              Return to Collections
            </button>
          </div>
        )}
      </main>
      <MiraLuxeFooter />
    </div>
  );
};

export default Miraluxecart;
