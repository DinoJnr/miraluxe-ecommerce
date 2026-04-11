import React, { useState, useEffect } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Miraluxeheader from "./Miraluxeheader";
import MiraLuxeFooter from "./MiraLuxeFooter";
import axios from "axios";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";

const Miraluxeshop = () => {
  const navigate = useNavigate();
  const [activeGender, setActiveGender] = useState("All");
  const [activeCategory, setActiveCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShopData = async () => {
      try {
        const res = await axios.get(`${MiraLuxe_Api}/upload/allproducts`);
        const data = res.data.products || res.data;
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch shop inventory:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchShopData();
  }, []);

  const handleAddToCart = (e, product) => {
    e.stopPropagation();

    if ((product.quantity || 0) <= 0) {
      alert("This item is currently sold out.");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("miraluxe_cart")) || [];
    const exists = cart.find((item) => item._id === product._id);

    if (exists) {
      if (exists.qty < product.quantity) {
        exists.qty += 1;
      } else {
        alert("Maximum available stock reached.");
        return;
      }
    } else {
      cart.push({
        ...product,
        qty: 1,
        userSelectedColor: product.colors?.[0] || "",
        userSelectedSize: product.sizes?.[0] || "",
      });
    }
    localStorage.setItem("miraluxe_cart", JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
  };

  const handleFavorite = (e, product) => {
    e.stopPropagation();
    let favs = JSON.parse(localStorage.getItem("miraluxe_favs")) || [];
    if (!favs.find((item) => item._id === product._id)) {
      favs.push(product);
      localStorage.setItem("miraluxe_favs", JSON.stringify(favs));
      alert("Added to favorites");
    }
  };

  const handleViewDetail = (product) => {
    localStorage.setItem("miraluxe_current_product", JSON.stringify(product));
    navigate("/miraluxe/productdetails");
  };

  const filteredProducts = products.filter((p) => {
    const genderMatch = activeGender === "All" || p.gender === activeGender;
    const categoryMatch =
      activeCategory === "All" || p.category === activeCategory;
    return genderMatch && categoryMatch;
  });

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#F9F6F2]">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-[#9D8461] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="font-serif italic text-[#9D8461]">
            Loading the Miraluxe Collection...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F9F6F2] min-h-screen">
      <Miraluxeheader />

      <main className="pt-32 pb-20 px-6 lg:px-16 max-w-[1800px] mx-auto">
        <div className="flex justify-center space-x-12 mb-16 border-b border-black/5 pb-6">
          {["All", "Female", "Male", "Unisex / Neutral"].map((g) => (
            <button
              key={g}
              onClick={() => setActiveGender(g)}
              className={`text-[10px] uppercase tracking-[0.4em] transition-all duration-300 ${
                activeGender === g
                  ? "text-[#1A1A1A] font-bold border-b border-black"
                  : "text-slate-400 hover:text-black"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <aside className="w-full lg:w-64 space-y-8">
            <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold italic font-serif">
              Category
            </h3>
            <ul className="space-y-4">
              {[
                "All",
                "Apparel",
                "Footwear",
                "Accessories",
                "Leather Goods",
              ].map((cat) => (
                <li
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs cursor-pointer transition uppercase tracking-widest ${
                    activeCategory === cat
                      ? "text-[#9D8461]"
                      : "text-slate-500 hover:text-black"
                  }`}
                >
                  {cat}
                </li>
              ))}
            </ul>
          </aside>

          <section className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-20">
                {filteredProducts.map((product) => {
                  const isSoldOut = (product.quantity || 0) <= 0;

                  return (
                    <div
                      key={product._id}
                      className={`group cursor-pointer ${isSoldOut ? "opacity-70" : ""}`}
                      onClick={() => handleViewDetail(product)}
                    >
                      <div className="relative aspect-[4/5] bg-white overflow-hidden mb-6 border border-black/5 shadow-sm">
                        <img
                          src={product.images && product.images[0]}
                          className={`w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110 ${isSoldOut ? "grayscale contrast-75" : ""}`}
                          alt={product.name}
                        />

                        {isSoldOut && (
                          <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                            <span className="bg-white/90 text-black text-[9px] uppercase tracking-[0.3em] font-bold px-4 py-2 backdrop-blur-sm">
                              Sold Out
                            </span>
                          </div>
                        )}

                        <div className="absolute top-4 right-4 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button
                            onClick={(e) => handleFavorite(e, product)}
                            className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-[#9D8461] hover:text-white transition"
                          >
                            <Heart size={16} strokeWidth={1.5} />
                          </button>
                        </div>

                        {!isSoldOut && (
                          <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                            <button
                              onClick={(e) => handleAddToCart(e, product)}
                              className="w-full py-4 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-[#9D8461] transition shadow-2xl"
                            >
                              Add to Cart
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <h4 className="text-sm font-light uppercase tracking-widest text-[#1A1A1A]">
                            {product.name}
                          </h4>
                          <span
                            className={`text-sm font-serif italic ${isSoldOut ? "text-slate-300 line-through" : ""}`}
                          >
                            {product.currency === "NGN" ? "₦" : "$"}
                            {Number(product.price).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-[9px] text-[#9D8461] uppercase tracking-[0.2em] font-medium">
                          {product.gender} — {product.category}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center border border-black/5 bg-white/50">
                <p className="font-serif italic text-slate-400">
                  The vault is empty for this selection.
                </p>
                <button
                  onClick={() => {
                    setActiveGender("All");
                    setActiveCategory("All");
                  }}
                  className="mt-4 text-[9px] uppercase tracking-widest underline"
                >
                  View All Pieces
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
      <MiraLuxeFooter />
    </div>
  );
};

export default Miraluxeshop;
