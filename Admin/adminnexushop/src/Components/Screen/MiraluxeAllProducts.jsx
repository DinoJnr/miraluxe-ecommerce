import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MiraluxeAdminSidebar from "./MiraluxeAdminSidebar";
import MiraluxeAdminTopNav from "./MiraluxeAdminTopNav";
import {
  Edit3,
  Eye,
  Trash2,
  Search,
  Filter,
  X,
  Globe,
  Settings,
  Truck,
  Ruler,
  Users,
} from "lucide-react";
import axios from "axios";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";

const MiraluxeAllProducts = () => {
  const [activeTab, setActiveTab] = useState("All Products");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchAtelierData = async () => {
      try {
        const res = await axios.get(`${MiraLuxe_Api}/upload/allproducts`);
        const data = res.data.products || res.data;
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAtelierData();
  }, []);
  const handleEdit = (id) => {
    navigate(`/miraluxe/admin/editproducts/${id}`);
  };

  const handleDelete = async (id, productName) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to remove "${productName}" from the Master Collection? This cannot be undone.`,
    );

    if (confirmDelete) {
      try {
        const res = await axios.delete(
          `${MiraLuxe_Api}/upload/delete/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
          },
        );

        if (res.status === 200) {
          // Remove from local state immediately
          setProducts(products.filter((p) => p._id !== id));
          alert("Product successfully de-accessioned.");
        }
      } catch (err) {
        console.error("Delete Error:", err);
        alert("Failed to delete product. Access denied or server error.");
      }
    }
  };
  const togglePublish = async (id) => {
    const product = products.find((p) => p._id === id);
    const currentStatus = product.status || "Unpublished";
    const newStatus =
      currentStatus === "Published" ? "Unpublished" : "Published";

    try {
      const response = await axios.patch(
        `${MiraLuxe_Api}/upload/status/${id}`,
        {
          status: newStatus,
        },
      );

      if (response.status === 200) {
        setProducts(
          products.map((p) => (p._id === id ? { ...p, status: newStatus } : p)),
        );
      }
    } catch (err) {
      console.error("Failed to update status on server:", err);
      alert("Could not update product status.");
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-[#FDFCFB]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#9D8461] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="font-serif italic text-[#9D8461]">
            Opening the Atelier...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#FDFCFB]">
      <MiraluxeAdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col relative">
        <MiraluxeAdminTopNav adminName="MiraLuxe Curator" adminId="#ML-8824" />

        <main className="p-10 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-serif italic text-[#1A1A1A]">
                Master Collection
              </h2>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#9D8461] mt-2 font-bold">
                Manage Boutique Inventory
              </p>
            </div>

            <div className="flex gap-4">
              <div className="flex items-center bg-white border border-black/5 px-4 py-2">
                <Search size={14} className="text-slate-400" />
                <input
                  type="text"
                  placeholder="Search product..."
                  className="bg-transparent outline-none text-[11px] ml-3 w-40 font-light"
                />
              </div>
              <button className="flex items-center gap-2 px-6 py-2 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest hover:bg-[#9D8461] transition shadow-lg">
                <Filter size={14} /> Filter
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white border border-black/5 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F9F6F2] border-b border-black/5">
                  <th className="p-6 text-[9px] uppercase tracking-[0.2em] font-bold text-slate-500">
                    Product Details
                  </th>
                  <th className="p-6 text-[9px] uppercase tracking-[0.2em] font-bold text-slate-500">
                    Category
                  </th>
                  <th className="p-6 text-[9px] uppercase tracking-[0.2em] font-bold text-slate-500 text-center">
                    Gender
                  </th>
                  <th className="p-6 text-[9px] uppercase tracking-[0.2em] font-bold text-slate-500">
                    Inventory
                  </th>
                  <th className="p-6 text-[9px] uppercase tracking-[0.2em] font-bold text-slate-500">
                    Status
                  </th>
                  <th className="p-6 text-[9px] uppercase tracking-[0.2em] font-bold text-slate-500 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {products.length > 0 ? (
                  products.map((p) => (
                    <tr
                      key={p._id}
                      className="border-b border-black/5 hover:bg-[#FDFCFB] transition-colors group"
                    >
                      <td className="p-6">
                        <div
                          className="flex items-center gap-4 cursor-pointer"
                          onClick={() => setSelectedProduct(p)}
                        >
                          <div className="w-12 h-12 bg-[#F9F6F2] border border-black/5 overflow-hidden flex items-center justify-center">
                            {p.images && p.images[0] ? (
                              <img
                                src={p.images[0]}
                                alt=""
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="text-[8px] text-slate-300">
                                NO IMG
                              </span>
                            )}
                          </div>
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-widest text-[#1A1A1A] group-hover:text-[#9D8461] transition-colors">
                              {p.name}
                            </p>
                            <p className="text-[9px] text-[#9D8461] mt-1 italic">
                              {p.currency || "$"} {p.price}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest">
                          {p.category}
                        </p>
                        <p className="text-[9px] text-slate-300 uppercase">
                          {p.subCategory}
                        </p>
                      </td>
                      {/* GENDER COLUMN */}
                      <td className="p-6 text-center">
                        <span className="text-[9px] px-2 py-1 border border-black/5 uppercase tracking-tighter bg-slate-50 text-slate-600 font-bold">
                          {p.gender || "Unisex"}
                        </span>
                      </td>
                      <td className="p-6">
                        <span
                          className={`text-[11px] font-serif italic ${p.quantity < 5 ? "text-red-500 font-bold animate-pulse" : "text-slate-600"}`}
                        >
                          {p.quantity} Units
                        </span>
                      </td>
                      <td className="p-6">
                        <button
                          onClick={() => togglePublish(p._id)}
                          className={`px-4 py-1.5 text-[9px] uppercase tracking-widest font-bold border transition-all ${
                            p.status === "Published"
                              ? "bg-green-50 text-green-700 border-green-200"
                              : "bg-slate-50 text-slate-400 border-slate-200"
                          }`}
                        >
                          {p.status || "Unpublished"}
                        </button>
                      </td>
                      <td className="p-6 text-right">
                        <div className="flex justify-end gap-3">
                          <button
                            onClick={() => setSelectedProduct(p)}
                            className="p-2 text-slate-400 hover:text-black transition rounded-full"
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            onClick={() => handleEdit(p._id)}
                            className="p-2 text-slate-400 hover:text-[#9D8461] transition rounded-full"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(p._id, p.name)}
                            className="p-2 text-slate-400 hover:text-red-600 transition rounded-full"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="p-20 text-center font-serif italic text-slate-400"
                    >
                      No products found in the collection.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>

        {/* --- THE PRODUCT DOSSIER OVERLAY --- */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div
              className="absolute inset-0 bg-black/30 backdrop-blur-md"
              onClick={() => setSelectedProduct(null)}
            />
            <div className="relative w-full max-w-xl bg-white shadow-2xl h-full overflow-y-auto border-l border-black/10 animate-in slide-in-from-right duration-500">
              <div className="p-8 border-b border-black/5 flex justify-between items-center bg-[#1A1A1A] text-white">
                <div>
                  <h3 className="text-xl font-serif italic">Product Dossier</h3>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-[#9D8461] mt-1 font-bold">
                    Technical Specifications
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="p-2 hover:rotate-90 transition-transform"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-8 space-y-10">
                <div className="grid grid-cols-2 gap-4">
                  {selectedProduct.images?.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      className="w-full aspect-[3/4] object-cover border border-black/5"
                      alt="product"
                    />
                  ))}
                </div>

                <section>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-4 border-b pb-2 tracking-widest">
                    Description
                  </label>
                  <h4 className="text-2xl font-serif text-[#1A1A1A] mb-3">
                    {selectedProduct.name}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed font-light italic">
                    {selectedProduct.description}
                  </p>
                </section>

                <div className="grid grid-cols-3 gap-6 border-y border-black/5 py-6">
                  <section>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-3 flex items-center gap-2">
                      <Users size={12} /> Gender
                    </label>
                    <p className="text-[11px] font-bold text-black uppercase">
                      {selectedProduct.gender || "Unisex"}
                    </p>
                  </section>
                  <section>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-3 flex items-center gap-2">
                      <Ruler size={12} /> Sizes
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.sizes?.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 bg-black text-white text-[9px] font-bold"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </section>
                  <section>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-3 flex items-center gap-2">
                      <Settings size={12} /> Colors
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.colors?.map((c) => (
                        <span
                          key={c}
                          className="px-2 py-0.5 bg-[#F9F6F2] border border-black/10 text-[9px] uppercase"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </section>
                </div>

                <section className="bg-[#F9F6F2] p-6 border border-black/5">
                  <label className="text-[10px] uppercase font-bold text-[#9D8461] block mb-4">
                    Master Specs
                  </label>
                  <div className="space-y-3">
                    {selectedProduct.specs?.map((spec, i) => (
                      <div
                        key={i}
                        className="flex justify-between border-b border-black/5 pb-2"
                      >
                        <span className="text-[10px] uppercase font-bold text-slate-500">
                          {spec.key}
                        </span>
                        <span className="text-[11px] font-serif italic text-black">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-between pt-2">
                      <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                        <Truck size={12} /> Global Shipping
                      </span>
                      <span className="text-[11px] font-bold text-black">
                        ${selectedProduct.shippingCost}
                      </span>
                    </div>
                  </div>
                </section>

                <section className="bg-slate-50 p-6">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-4 flex items-center gap-2">
                    <Globe size={12} /> Search Visibility
                  </label>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[9px] uppercase text-slate-400 font-bold mb-1">
                        Meta Title
                      </p>
                      <p className="text-xs text-[#1A1A1A] font-medium">
                        {selectedProduct.metaTitle}
                      </p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase text-slate-400 font-bold mb-1">
                        Keywords
                      </p>
                      <p className="text-xs text-[#1A1A1A] font-medium italic">
                        {selectedProduct.keywords}
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MiraluxeAllProducts;
