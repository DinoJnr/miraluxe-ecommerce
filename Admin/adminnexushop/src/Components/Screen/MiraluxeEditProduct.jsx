import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import MiraluxeAdminSidebar from "./MiraluxeAdminSidebar";
import MiraluxeAdminTopNav from "./MiraluxeAdminTopNav";
import {
  Upload,
  X,
  Trash2,
  Globe,
  Ruler,
  Settings,
  ArrowLeft,
  RefreshCw,
  Save,
  Loader2,
  Users,
  Package,
} from "lucide-react";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";

const MiraluxeEditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("All Products");
  const [loading, setLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  const [images, setImages] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);
  const fileInputRef = useRef(null);

  const [productData, setProductData] = useState({
    name: "",
    price: "",
    currency: "USD",
    quantity: "",
    category: "Apparel",
    subCategory: "T-Shirts",
    availability: "In Stock",
    gender: "Unisex / Neutral",
    shippingCost: "",
    description: "",
    colors: [],
    sizes: [],
    specs: [],
    tags: [],
    metaTitle: "",
    keywords: "",
    dimensions: { length: "", width: "", height: "" },
  });

  const categoryMap = {
    Apparel: ["T-Shirts", "Suits", "Native Wear", "Kaftans"],
    Footwear: ["Oxford Shoes", "Loafers", "Sneakers"],
    Accessories: ["Watches", "Belts", "Jewelry"],
    "Leather Goods": ["Travel Bags", "Wallets"],
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `${MiraLuxe_Api}/upload/products/${id}`,
        );
        const data = response.data.product || response.data;

        setProductData({
          ...data,
          colors: data.colors || [],
          sizes: data.sizes || [],
          specs: data.specs || [],
          tags: data.tags || [],
          dimensions: data.dimensions || { length: "", width: "", height: "" },
          gender: data.gender || "Unisex / Neutral",
          metaTitle: data.metaTitle || "",
          keywords: data.keywords || "",
        });
        setImages(data.images || []);
        setIsFetching(false);
      } catch (error) {
        console.error(error);
        setIsFetching(false);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setImageFiles((prev) => [...prev, ...files]);
    const newPreviews = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...newPreviews]);
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const formData = new FormData();

      Object.keys(productData).forEach((key) => {
        if (["colors", "sizes", "specs", "tags", "dimensions"].includes(key)) {
          formData.append(key, JSON.stringify(productData[key]));
        } else {
          formData.append(key, productData[key]);
        }
      });

      imageFiles.forEach((file) => formData.append("images", file));

      formData.append(
        "existingImages",
        JSON.stringify(
          images.filter(
            (img) => typeof img === "string" && !img.startsWith("blob:"),
          ),
        ),
      );

      const token = localStorage.getItem("adminToken");
      await axios.put(`${MiraLuxe_Api}/upload/products/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Product updated successfully!");
      navigate("/miraluxe/admin/allproducts");
    } catch (error) {
      alert("Error updating product.");
    } finally {
      setLoading(false);
    }
  };

  if (isFetching)
    return (
      <div className="flex h-screen items-center justify-center font-serif italic text-[#9D8461]">
        Retrieving Masterpiece Details...
      </div>
    );

  return (
    <div className="flex min-h-screen bg-[#FDFCFB]">
      <MiraluxeAdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col">
        <MiraluxeAdminTopNav adminName="MiraLuxe Curator" adminId="#ML-8824" />

        <main className="p-10 max-w-7xl mx-auto w-full pb-20">
          <div className="flex justify-between items-center mb-8 border-b border-black/5 pb-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="p-2 border border-black/10 hover:bg-white transition-all"
              >
                <ArrowLeft size={18} />
              </button>
              <div>
                <h2 className="text-3xl font-serif italic text-[#1A1A1A]">
                  Edit Product
                </h2>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#9D8461] mt-1 font-bold">
                  Modifying: {productData?.name}
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => window.location.reload()}
                className="flex items-center gap-2 px-6 py-4 border border-black/10 text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-all"
              >
                <RefreshCw size={14} /> Reset
              </button>
              <button
                onClick={handleSave}
                disabled={loading}
                className="flex items-center gap-3 px-10 py-4 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#9D8461] transition-all shadow-xl"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={14} />
                ) : (
                  <Save size={14} />
                )}{" "}
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-6">
              {/* Image Section */}
              <div className="bg-white p-6 border border-black/5 shadow-sm">
                <label className="text-[9px] uppercase tracking-widest font-bold text-slate-400 block mb-3">
                  Update Pictures
                </label>
                <input
                  type="file"
                  multiple
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                  accept="image/*"
                />
                <div
                  onClick={() => fileInputRef.current.click()}
                  className="aspect-square bg-[#F9F6F2] border-2 border-dashed border-black/10 flex flex-col items-center justify-center cursor-pointer hover:border-[#9D8461] mb-4"
                >
                  <Upload size={20} className="text-slate-300 mb-1" />
                  <p className="text-[8px] uppercase tracking-widest font-bold">
                    Upload New Visuals
                  </p>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {images?.map((img, i) => (
                    <div
                      key={i}
                      className="aspect-square relative border border-black/5"
                    >
                      <img
                        src={img}
                        className="w-full h-full object-cover"
                        alt="product"
                      />
                      <button
                        onClick={() =>
                          setImages(images.filter((_, idx) => idx !== i))
                        }
                        className="absolute -top-1 -right-1 bg-black text-white rounded-full p-0.5"
                      >
                        <X size={8} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Variants Section */}
              <div className="bg-white p-6 border border-black/5 shadow-sm space-y-6">
                <p className="text-[10px] uppercase font-bold text-slate-400 border-b pb-2">
                  Variants Control
                </p>
                <div>
                  <label className="text-[8px] uppercase font-bold block mb-2">
                    Available Colors
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {productData.colors.map((c, i) => (
                      <span
                        key={i}
                        className="bg-slate-100 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest flex items-center gap-2"
                      >
                        {c}{" "}
                        <X
                          size={10}
                          className="cursor-pointer"
                          onClick={() =>
                            setProductData({
                              ...productData,
                              colors: productData.colors.filter(
                                (_, idx) => idx !== i,
                              ),
                            })
                          }
                        />
                      </span>
                    ))}
                    <input
                      type="text"
                      placeholder="Add color..."
                      className="text-[10px] outline-none border-b w-full mt-2 py-1"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          setProductData({
                            ...productData,
                            colors: [...productData.colors, e.target.value],
                          });
                          e.target.value = "";
                        }
                      }}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[8px] uppercase font-bold block mb-2">
                    Sizes
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {productData.sizes.map((s, i) => (
                      <span
                        key={i}
                        className="bg-black text-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest flex items-center gap-2"
                      >
                        {s}{" "}
                        <X
                          size={10}
                          className="cursor-pointer"
                          onClick={() =>
                            setProductData({
                              ...productData,
                              sizes: productData.sizes.filter(
                                (_, idx) => idx !== i,
                              ),
                            })
                          }
                        />
                      </span>
                    ))}
                    <input
                      type="text"
                      placeholder="Add size..."
                      className="text-[10px] outline-none border-b w-full mt-2 py-1"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          setProductData({
                            ...productData,
                            sizes: [...productData.sizes, e.target.value],
                          });
                          e.target.value = "";
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              {/* Info Section */}
              <div className="bg-white p-8 border border-black/5 shadow-sm space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-slate-400">
                      Product Name
                    </label>
                    <input
                      type="text"
                      className="w-full border-b py-2 outline-none text-sm font-light"
                      value={productData.name}
                      onChange={(e) =>
                        setProductData({ ...productData, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase font-bold text-slate-400">
                        Price
                      </label>
                      <input
                        type="number"
                        className="w-full border-b py-2 outline-none text-sm font-light"
                        value={productData.price}
                        onChange={(e) =>
                          setProductData({
                            ...productData,
                            price: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase font-bold text-slate-400">
                        Currency
                      </label>
                      <select
                        className="w-full border-b py-2 outline-none text-sm"
                        value={productData.currency}
                        onChange={(e) =>
                          setProductData({
                            ...productData,
                            currency: e.target.value,
                          })
                        }
                      >
                        <option>USD</option>
                        <option>NGN</option>
                        <option>EUR</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-slate-400">
                      Quantity
                    </label>
                    <input
                      type="number"
                      className="w-full border-b py-2 outline-none text-sm"
                      value={productData.quantity}
                      onChange={(e) =>
                        setProductData({
                          ...productData,
                          quantity: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-slate-400">
                      Category
                    </label>
                    <select
                      className="w-full border-b py-2 outline-none text-sm"
                      value={productData.category}
                      onChange={(e) =>
                        setProductData({
                          ...productData,
                          category: e.target.value,
                        })
                      }
                    >
                      {Object.keys(categoryMap).map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-slate-400">
                      Sub Category
                    </label>
                    <select
                      className="w-full border-b py-2 outline-none text-sm"
                      value={productData.subCategory}
                      onChange={(e) =>
                        setProductData({
                          ...productData,
                          subCategory: e.target.value,
                        })
                      }
                    >
                      {categoryMap[productData.category]?.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6 border-t pt-6 border-black/5">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-[#9D8461] flex items-center gap-2">
                      <Users size={12} /> Target Gender
                    </label>
                    <select
                      value={productData.gender}
                      onChange={(e) =>
                        setProductData({
                          ...productData,
                          gender: e.target.value,
                        })
                      }
                      className="w-full border-b py-2 outline-none text-sm bg-transparent"
                    >
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Unisex / Neutral">Unisex / Neutral</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-slate-400 flex items-center gap-2">
                      <Package size={12} /> Availability
                    </label>
                    <select
                      value={productData.availability}
                      onChange={(e) =>
                        setProductData({
                          ...productData,
                          availability: e.target.value,
                        })
                      }
                      className="w-full border-b py-2 outline-none text-sm bg-transparent"
                    >
                      <option>In Stock</option>
                      <option>Pre-Order</option>
                      <option>Sold Out</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-slate-400">
                      Shipping Cost
                    </label>
                    <input
                      type="number"
                      className="w-full border-b py-2 outline-none text-sm"
                      value={productData.shippingCost}
                      onChange={(e) =>
                        setProductData({
                          ...productData,
                          shippingCost: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-1 pt-4">
                  <label className="text-[9px] uppercase font-bold text-slate-400">
                    Product Narrative
                  </label>
                  <textarea
                    className="w-full border border-black/5 p-4 mt-2 outline-none text-sm font-light h-32 resize-none"
                    value={productData.description}
                    onChange={(e) =>
                      setProductData({
                        ...productData,
                        description: e.target.value,
                      })
                    }
                  ></textarea>
                </div>
              </div>

              <div className="bg-white p-8 border border-black/5 shadow-sm space-y-10">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#9D8461] flex items-center gap-2 mb-6">
                    <Settings size={14} /> Technical Specifications
                  </label>
                  {productData.specs.map((spec, i) => (
                    <div key={i} className="flex gap-4 mb-4">
                      <input
                        type="text"
                        placeholder="Key"
                        className="flex-1 bg-[#F9F6F2] p-3 text-xs outline-none"
                        value={spec.key}
                        onChange={(e) => {
                          const n = [...productData.specs];
                          n[i].key = e.target.value;
                          setProductData({ ...productData, specs: n });
                        }}
                      />
                      <input
                        type="text"
                        placeholder="Value"
                        className="flex-1 bg-[#F9F6F2] p-3 text-xs outline-none"
                        value={spec.value}
                        onChange={(e) => {
                          const n = [...productData.specs];
                          n[i].value = e.target.value;
                          setProductData({ ...productData, specs: n });
                        }}
                      />
                      <button
                        onClick={() =>
                          setProductData({
                            ...productData,
                            specs: productData.specs.filter(
                              (_, idx) => idx !== i,
                            ),
                          })
                        }
                      >
                        <Trash2
                          size={16}
                          className="text-red-300 hover:text-red-500"
                        />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() =>
                      setProductData({
                        ...productData,
                        specs: [...productData.specs, { key: "", value: "" }],
                      })
                    }
                    className="text-[9px] font-bold uppercase tracking-widest text-[#9D8461]"
                  >
                    + Add Specification
                  </button>
                </div>

                {/* <div className="border-t border-black/5 pt-8">
                  <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-2 mb-6"><Ruler size={14} /> Packaging Dimensions</label>
                  <div className="flex gap-4">
                    {["length", "width", "height"].map((dim) => (
                      <input key={dim} type="text" placeholder={dim.toUpperCase()} className="flex-1 bg-[#F9F6F2] p-3 text-xs text-center" value={productData.dimensions[dim]} onChange={(e) => setProductData({...productData, dimensions: {...productData.dimensions, [dim]: e.target.value}})} />
                    ))}
                  </div>
                </div> */}
              </div>

              {/* SEO Section */}
              <div className="bg-[#1A1A1A] p-10 text-white rounded-sm shadow-2xl">
                <div className="flex items-center gap-3 mb-8">
                  <Globe size={18} className="text-[#9D8461]" />
                  <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold">
                    SEO Optimization
                  </h4>
                </div>
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <input
                    type="text"
                    placeholder="Meta Title"
                    value={productData.metaTitle}
                    onChange={(e) =>
                      setProductData({
                        ...productData,
                        metaTitle: e.target.value,
                      })
                    }
                    className="bg-transparent border-b border-white/20 py-2 outline-none text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Keywords"
                    value={productData.keywords}
                    onChange={(e) =>
                      setProductData({
                        ...productData,
                        keywords: e.target.value,
                      })
                    }
                    className="bg-transparent border-b border-white/20 py-2 outline-none text-xs"
                  />
                </div>
                {/* <div className="space-y-2">
                  <label className="text-[8px] uppercase tracking-widest text-slate-500 font-bold block">Search Tags (Press Enter)</label>
                  <div className="flex flex-wrap gap-2 p-4 bg-white/5 border border-white/10 rounded-sm">
                    {productData.tags.map((tag, i) => (
                      <span key={i} className="bg-[#9D8461] text-white text-[9px] px-3 py-1.5 flex items-center gap-2 rounded-full font-bold uppercase tracking-widest">
                        {tag} <X size={10} className="cursor-pointer" onClick={() => setProductData({ ...productData, tags: productData.tags.filter((_, idx) => idx !== i) })} />
                      </span>
                    ))}
                    <input type="text" className="bg-transparent outline-none text-xs text-slate-200 flex-1 min-w-[150px]" placeholder="Add keyword..." onKeyDown={(e) => { if (e.key === "Enter") { setProductData({ ...productData, tags: [...productData.tags, e.target.value] }); e.target.value = ""; }}} />
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MiraluxeEditProduct;
