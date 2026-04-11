import React, { useState, useRef } from "react";
import MiraluxeAdminSidebar from "./MiraluxeAdminSidebar";
import MiraluxeAdminTopNav from "./MiraluxeAdminTopNav";
import {
  Upload,
  Plus,
  X,
  Trash2,
  Globe,
  Truck,
  Ruler,
  Settings,
  ChevronDown,
  Users,
  Package,
} from "lucide-react";
import axios from "axios";

const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";

const MiraluxeAddProduct = () => {
  const [activeTab, setActiveTab] = useState("Add Product");

  const [images, setImages] = useState([]);
  const [rawFiles, setRawFiles] = useState([]);
  const fileInputRef = useRef(null);

  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [quantity, setQuantity] = useState(1);
  const [description, setDescription] = useState("");
  const [shippingCost, setShippingCost] = useState(0);
  const [gender, setGender] = useState("Unisex / Neutral");
  const [availability, setAvailability] = useState("In Stock");

  const [metaTitle, setMetaTitle] = useState("");
  const [keywords, setKeywords] = useState("");

  const [colors, setColors] = useState([]);
  const [sizes, setSizes] = useState([]);

  const [specs, setSpecs] = useState([{ key: "", value: "" }]);

  const categoryMap = {
    Apparel: ["T-Shirts", "Suits", "Native Wear", "Kaftans"],
    Footwear: ["Oxford Shoes", "Loafers", "Sneakers"],
    Accessories: ["Watches", "Belts", "Jewelry"],
    "Leather Goods": ["Travel Bags", "Wallets"],
  };
  const [selectedCategory, setSelectedCategory] = useState("Apparel");
  const [subCategory, setSubCategory] = useState("T-Shirts");

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setRawFiles((prev) => [...prev, ...files]);
    const newPreviews = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...newPreviews]);
  };

  const handlePublish = async () => {
    if (!productName || !price || rawFiles.length === 0) {
      alert("Please provide a name, price, and at least one image.");
      return;
    }

    const formData = new FormData();
    rawFiles.forEach((file) => formData.append("images", file));

    formData.append("name", productName);
    formData.append("price", price);
    formData.append("currency", currency);
    formData.append("quantity", quantity);
    formData.append("category", selectedCategory);
    formData.append("subCategory", subCategory);
    formData.append("gender", gender);
    formData.append("availability", availability);
    formData.append("status", "Unpublished");

    formData.append("description", description);
    formData.append("shippingCost", shippingCost);
    formData.append("metaTitle", metaTitle);
    formData.append("keywords", keywords);

    const filteredSpecs = specs.filter(
      (s) => s.key.trim() !== "" && s.value.trim() !== "",
    );
    formData.append("colors", JSON.stringify(colors));
    formData.append("sizes", JSON.stringify(sizes));
    formData.append("specs", JSON.stringify(filteredSpecs));

    try {
      const res = await axios.post(
      `${MiraLuxe_Api}/upload/addproduct`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
      alert("Masterpiece Published to Atelier!");
      // navigate("/miraluxe/admin/addproduct");
    } catch (err) {
      console.error("Frontend Error:", err.response?.data || err.message);
      alert("Upload failed.");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FDFCFB]">
      <MiraluxeAdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col">
        <MiraluxeAdminTopNav adminName="MiraLuxe Curator" adminId="#ML-8824" />

        <main className="p-10 max-w-7xl mx-auto w-full pb-20">
          <div className="flex justify-between items-center mb-8 border-b border-black/5 pb-6">
            <h2 className="text-3xl font-serif italic text-[#1A1A1A]">
              Add New Product
            </h2>
            <button
              onClick={handlePublish}
              className="px-10 py-4 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#9D8461] transition-all"
            >
              Publish Product
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white p-6 border border-black/5 shadow-sm">
                <label className="text-[9px] uppercase tracking-widest font-bold text-slate-400 block mb-3">
                  Product Pictures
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
                  <p className="text-[8px] uppercase tracking-widest">
                    Upload Multiple
                  </p>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {images.map((img, i) => (
                    <div
                      key={i}
                      className="aspect-square relative border border-black/5"
                    >
                      <img
                        src={img}
                        className="w-full h-full object-cover"
                        alt="preview"
                      />
                      <button
                        onClick={() => {
                          setImages(images.filter((_, idx) => idx !== i));
                          setRawFiles(rawFiles.filter((_, idx) => idx !== i));
                        }}
                        className="absolute -top-1 -right-1 bg-black text-white rounded-full p-0.5"
                      >
                        <X size={8} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 border border-black/5 shadow-sm space-y-4">
                <p className="text-[9px] uppercase font-bold text-slate-400 border-b pb-2">
                  Product Variants
                </p>
                <div>
                  <label className="text-[8px] uppercase font-bold">
                    Available Colors
                  </label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {colors.map((c, i) => (
                      <span
                        key={i}
                        className="bg-slate-100 px-2 py-1 text-[10px] flex items-center gap-1"
                      >
                        {c}{" "}
                        <X
                          size={10}
                          className="cursor-pointer"
                          onClick={() =>
                            setColors(colors.filter((_, idx) => idx !== i))
                          }
                        />
                      </span>
                    ))}
                    <input
                      type="text"
                      placeholder="Type color & hit Enter"
                      className="text-[10px] outline-none border-b w-full mt-1"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          setColors([...colors, e.target.value]);
                          e.target.value = "";
                        }
                      }}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[8px] uppercase font-bold">
                    Sizes / Numbers
                  </label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {sizes.map((s, i) => (
                      <span
                        key={i}
                        className="bg-black text-white px-2 py-1 text-[10px] flex items-center gap-1"
                      >
                        {s}{" "}
                        <X
                          size={10}
                          className="cursor-pointer"
                          onClick={() =>
                            setSizes(sizes.filter((_, idx) => idx !== i))
                          }
                        />
                      </span>
                    ))}
                    <input
                      type="text"
                      placeholder="Type XL or 44 & hit Enter"
                      className="text-[10px] outline-none border-b w-full mt-1"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          setSizes([...sizes, e.target.value]);
                          e.target.value = "";
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white p-8 border border-black/5 shadow-sm space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-slate-400">
                      Product Name
                    </label>
                    <input
                      type="text"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      className="w-full border-b py-2 outline-none text-sm"
                      placeholder="Enter name"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase font-bold text-slate-400">
                        Price
                      </label>
                      <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full border-b py-2 outline-none text-sm"
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase font-bold text-slate-400">
                        Currency
                      </label>
                      <select
                        onChange={(e) => setCurrency(e.target.value)}
                        className="w-full border-b py-2 outline-none text-sm"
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
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full border-b py-2 outline-none text-sm"
                      placeholder="1"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-slate-400">
                      Category
                    </label>
                    <select
                      className="w-full border-b py-2 outline-none text-sm"
                      onChange={(e) => setSelectedCategory(e.target.value)}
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
                      onChange={(e) => setSubCategory(e.target.value)}
                      className="w-full border-b py-2 outline-none text-sm"
                    >
                      {categoryMap[selectedCategory].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* UPDATED ROW 3: GENDER, AVAILABILITY, SHIPPING */}
                <div className="grid grid-cols-3 gap-6 border-t pt-6 border-black/5">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-[#9D8461] flex items-center gap-2">
                      <Users size={12} /> Target Gender
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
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
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value)}
                      className="w-full border-b py-2 outline-none text-sm bg-transparent"
                    >
                      <option value="In Stock">In Stock</option>
                      <option value="Pre-Order">Pre-Order</option>
                      <option value="Sold Out">Sold Out</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-slate-400">
                      Shipping Cost
                    </label>
                    <input
                      type="number"
                      value={shippingCost}
                      onChange={(e) => setShippingCost(e.target.value)}
                      className="w-full border-b py-2 outline-none text-sm"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-slate-400">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full border p-3 mt-2 outline-none text-sm h-24"
                    placeholder="Write about product..."
                  ></textarea>
                </div>
              </div>

              <div className="bg-white p-8 border border-black/5 shadow-sm space-y-8">
                <div>
                  <label className="text-[9px] uppercase font-bold text-[#9D8461] flex items-center gap-2 mb-4">
                    <Settings size={14} /> Custom Specifications
                  </label>
                  {specs.map((spec, i) => (
                    <div key={i} className="flex gap-4 mb-3">
                      <input
                        type="text"
                        placeholder="Spec Label"
                        className="flex-1 border p-2 text-xs"
                        value={spec.key}
                        onChange={(e) => {
                          const n = [...specs];
                          n[i].key = e.target.value;
                          setSpecs(n);
                        }}
                      />
                      <input
                        type="text"
                        placeholder="Value"
                        className="flex-1 border p-2 text-xs"
                        value={spec.value}
                        onChange={(e) => {
                          const n = [...specs];
                          n[i].value = e.target.value;
                          setSpecs(n);
                        }}
                      />
                      <button
                        onClick={() =>
                          setSpecs(specs.filter((_, idx) => idx !== i))
                        }
                      >
                        <Trash2 size={14} className="text-red-300" />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => setSpecs([...specs, { key: "", value: "" }])}
                    className="text-[9px] font-bold uppercase text-[#9D8461]"
                  >
                    + Add Specification
                  </button>
                </div>
              </div>

              <div className="bg-[#1A1A1A] p-8 text-white">
                <label className="text-[9px] uppercase font-bold text-[#9D8461] flex items-center gap-2 mb-4">
                  <Globe size={14} /> SEO & Search
                </label>
                <div className="grid grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Meta Title"
                    value={metaTitle}
                    onChange={(e) => setMetaTitle(e.target.value)}
                    className="bg-transparent border-b border-white/20 py-2 outline-none text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Keywords"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    className="bg-transparent border-b border-white/20 py-2 outline-none text-xs"
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MiraluxeAddProduct;
