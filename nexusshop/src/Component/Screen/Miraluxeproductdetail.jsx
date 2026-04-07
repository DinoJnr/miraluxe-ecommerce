import React, { useState, useEffect } from "react";
import {
  Heart,
  ShoppingBag,
  ChevronRight,
  Ruler,
  ChevronDown,
  AlertCircle,
  Check,
} from "lucide-react";
import MiraLuxeFooter from "./MiraLuxeFooter";
import Miraluxeheader from "./Miraluxeheader";

const Miraluxeproductdetail = () => {
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("miraluxe_current_product");
    if (data) {
      const parsedProduct = JSON.parse(data);
      setProduct(parsedProduct);
      if (parsedProduct.colors?.length > 0)
        setSelectedColor(parsedProduct.colors[0]);
    }
    const savedCart = JSON.parse(localStorage.getItem("miraluxe_cart")) || [];
    setCartItems(savedCart);
  }, []);

  if (!product) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#F9F6F2]">
        <div className="w-10 h-10 border-2 border-[#9D8461] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const dbQuantity = product.quantity || 0;
  const itemInCart = cartItems.find(
    (item) =>
      item._id === product._id &&
      item.userSelectedColor === selectedColor &&
      item.userSelectedSize === selectedSize,
  );
  const qtyInBag = itemInCart ? itemInCart.qty : 0;
  const availableStock = dbQuantity - qtyInBag;
  const isOutOfStock = availableStock <= 0;

  const addToCart = () => {
    if (isOutOfStock) return;

    if (product.colors?.length > 0 && !selectedColor) {
      alert("Please select a color masterpiece.");
      return;
    }
    if (product.sizes?.length > 0 && !selectedSize) {
      alert("Please select your preferred size.");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("miraluxe_cart")) || [];
    const existingIndex = cart.findIndex(
      (item) =>
        item._id === product._id &&
        item.userSelectedColor === selectedColor &&
        item.userSelectedSize === selectedSize,
    );

    if (existingIndex > -1) {
      if (cart[existingIndex].qty < dbQuantity) {
        cart[existingIndex].qty += 1;
      } else {
        alert("The vault has reached its limit for this specific style.");
        return;
      }
    } else {
      cart.push({
        ...product,
        qty: 1,
        userSelectedColor: selectedColor,
        userSelectedSize: selectedSize,
      });
    }

    localStorage.setItem("miraluxe_cart", JSON.stringify(cart));

    setCartItems(cart);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 3000);
  };

  const toggleFavorite = (prod) => {
    let favs = JSON.parse(localStorage.getItem("miraluxe_favs")) || [];
    if (!favs.find((item) => item._id === prod._id)) {
      favs.push(prod);
      localStorage.setItem("miraluxe_favs", JSON.stringify(favs));
      alert("Added to your wishlist.");
    }
  };

  return (
    <div className="bg-[#F9F6F2] min-h-screen">
      <Miraluxeheader />

      <main className="pt-32 pb-20 px-6 lg:px-16 max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-12">
          <span
            className="cursor-pointer hover:text-black"
            onClick={() => window.history.back()}
          >
            Collections
          </span>
          <ChevronRight size={10} />
          <span className="text-black font-bold">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7 flex flex-col-reverse lg:flex-row gap-4">
            <div className="flex lg:flex-col gap-4">
              {product.images?.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-24 overflow-hidden border transition-all duration-500 ${activeImage === idx ? "border-[#9D8461] scale-105" : "border-transparent opacity-40 hover:opacity-100"}`}
                >
                  <img
                    src={img}
                    className="w-full h-full object-cover"
                    alt="thumbnail"
                  />
                </button>
              ))}
            </div>
            <div className="flex-1 aspect-[3/4] bg-white overflow-hidden shadow-2xl">
              <img
                src={product.images?.[activeImage]}
                className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-110"
                alt={product.name}
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-10">
            <div>
              <div className="mb-6 h-8">
                {" "}
                {isOutOfStock ? (
                  <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-red-500 bg-red-50 px-4 py-2 rounded-full border border-red-100">
                    {qtyInBag >= dbQuantity && dbQuantity > 0
                      ? "All in Cart"
                      : "Sold Out"}
                  </span>
                ) : (
                  <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-[#9D8461] bg-[#9D8461]/5 px-4 py-2 rounded-full border border-[#9D8461]/20">
                    Available — {availableStock} styles remaining
                  </span>
                )}
              </div>

              <h1 className="text-5xl font-serif italic mb-4 text-[#1A1A1A]">
                {product.name}
              </h1>
              <p className="text-3xl font-light text-[#9D8461] font-serif">
                {product.currency === "NGN" ? "₦" : "$"}
                {Number(product.price).toLocaleString()}
              </p>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed font-light italic border-l-2 border-[#9D8461]/20 pl-6">
              {product.description}
            </p>

            <div className="space-y-8">
              {product.colors?.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-400">
                    Color: {selectedColor}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-6 py-2 border text-[10px] uppercase tracking-widest transition-all duration-300 ${
                          selectedColor === color
                            ? "bg-black text-white border-black"
                            : "border-slate-200 text-slate-400 hover:border-black hover:text-black"
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.sizes?.length > 0 && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-400">
                      Size
                    </h3>
                    <button className="text-[9px] uppercase tracking-[0.2em] text-[#9D8461] flex items-center gap-1">
                      <Ruler size={12} /> Guide
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-4 border text-xs transition-all duration-300 ${
                          selectedSize === size
                            ? "bg-[#1A1A1A] text-white"
                            : "border-slate-200 text-slate-400 hover:border-black hover:text-black"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-6 space-y-4">
              <button
                onClick={addToCart}
                disabled={isOutOfStock || isAdded}
                className={`w-full py-6 text-[10px] uppercase tracking-[0.5em] font-bold transition-all duration-700 flex items-center justify-center gap-4
                  ${
                    isOutOfStock
                      ? "bg-slate-100 text-slate-300 cursor-not-allowed"
                      : isAdded
                        ? "bg-green-600 text-white"
                        : "bg-[#1A1A1A] text-white hover:bg-[#9D8461]"
                  }`}
              >
                {isAdded ? <Check size={18} /> : <ShoppingBag size={18} />}
                {isOutOfStock
                  ? "Style Unavailable"
                  : isAdded
                    ? "Added to Cart"
                    : "Add to Collection"}
              </button>

              <button
                onClick={() => toggleFavorite(product)}
                className="w-full py-6 border border-black/10 text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-white hover:border-black transition-all flex items-center justify-center gap-4 group"
              >
                <Heart
                  size={18}
                  className="group-hover:fill-[#9D8461] group-hover:text-[#9D8461] transition-all"
                />
                Wishlist
              </button>
            </div>
          </div>
        </div>
      </main>
      <MiraLuxeFooter />
    </div>
  );
};

export default Miraluxeproductdetail;
