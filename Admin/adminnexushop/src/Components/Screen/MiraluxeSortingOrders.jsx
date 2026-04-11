import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Calendar,
  Clock,
  Eye,
  Check,
  ArrowLeft,
  PackageSearch,
  ChevronRight,
  RotateCcw,
  Box,
  X,
  User,
  Phone,
  MapPin,
  Globe,
  Hash,
} from "lucide-react";
import MiraluxeAdminSidebar from "./MiraluxeAdminSidebar";
import MiraluxeAdminTopNav from "./MiraluxeAdminTopNav";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";
const MiraluxeSortingOrders = () => {
  const [activeTab, setActiveTab] = useState("Sorting");
  const [sortingOrders, setSortingOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAcceptedOrders = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `${MiraLuxe_Api}/order/accepted-orders`,
      );
      if (res.data.success) {
        console.log("RAW ORDER DATA:", res.data.orders);
        setSortingOrders(res.data.orders);
      }
    } catch (err) {
      console.error("Archive retrieval failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAcceptedOrders();
  }, []);

  const handleProcess = async (id) => {
    try {
      await axios.post(`${MiraLuxe_Api}/order/process/${id}`);

      setSortingOrders((prev) => prev.filter((order) => order._id !== id));
      setSelectedOrder(null);

      alert("Order processed successfully.");
    } catch (error) {
      console.error("Processing error:", error);
      alert("Request failed. Check the console.");
    }
  };

  const handleReturnToPending = (id) => {
    setSortingOrders((prev) => prev.filter((order) => order._id !== id));
    if (selectedOrder?._id === id) setSelectedOrder(null);
  };

  return (
    <div className="bg-[#F9F6F2] min-h-screen flex relative">
      <MiraluxeAdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col text-black min-w-0">
        <MiraluxeAdminTopNav adminName="MiraLuxe Curator" adminId="#ML-8824" />

        <main className="p-10 max-w-7xl w-full mx-auto">
          {/* Header */}
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-[10px] uppercase tracking-[0.5em] text-[#9D8461] mb-2 block font-bold">
                Stage II: Preparation
              </span>
              <h1 className="text-4xl font-serif italic text-black">
                Sorting Chamber
              </h1>
            </div>

            {sortingOrders.length > 0 && (
              <div className="flex gap-4">
                <button
                  onClick={() => setSortingOrders([])}
                  className="flex items-center gap-3 px-6 py-3 border border-black/10 bg-white text-[9px] uppercase tracking-widest font-bold hover:bg-black hover:text-white transition-all"
                >
                  <RotateCcw size={14} /> Return All
                </button>
                <button
                  onClick={() => setSortingOrders([])}
                  className="flex items-center gap-3 px-6 py-3 bg-black text-white text-[9px] uppercase tracking-widest font-bold hover:bg-[#9D8461] transition-all"
                >
                  Process All
                </button>
              </div>
            )}
          </div>

          {/* List */}
          <div className="space-y-4">
            {loading ? (
              <div className="py-20 text-center font-serif italic text-slate-400">
                Consulting Archives...
              </div>
            ) : (
              sortingOrders.map((order) => (
                <div
                  key={order._id}
                  className="bg-white border border-black/[0.03] p-8 flex items-center justify-between group hover:shadow-xl transition-all duration-500"
                >
                  <div className="flex gap-16 items-center">
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                        Sorting Ref.
                      </p>
                      <p className="text-xs font-bold tracking-tighter">
                        #{order.orderId || order._id.slice(-6).toUpperCase()}
                      </p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                        Name
                      </p>
                      <p className="text-xs font-medium uppercase tracking-widest">
                        {order.customer?.fullName ||
                          `${order.customer?.firstname} ${order.customer?.lastname}`}
                      </p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                        Value
                      </p>
                      <p className="text-lg font-serif italic text-[#9D8461]">
                        ₦{order.totalAmount?.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="p-3 text-slate-400 hover:text-black transition flex items-center gap-2 text-[9px] uppercase font-bold tracking-widest"
                    >
                      Dossier <Eye size={14} />
                    </button>
                    <button
                      onClick={() => handleReturnToPending(order._id)}
                      className="p-3 border border-black/5 text-slate-400 hover:bg-black hover:text-white transition rounded-full"
                    >
                      <RotateCcw size={16} />
                    </button>
                    <button
                      onClick={() => handleProcess(order._id)}
                      className="p-3 bg-[#9D8461] text-white hover:bg-black transition rounded-full shadow-md"
                    >
                      <Check size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}

            {!loading && sortingOrders.length === 0 && (
              <div className="py-40 text-center border border-dashed border-black/10">
                <Box
                  size={40}
                  className="mx-auto text-slate-200 mb-4"
                  strokeWidth={1}
                />
                <p className="font-serif italic text-xl text-slate-400">
                  Sorting Floor is Clear.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* --- SORTING DOSSIER --- */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[9999] flex justify-end">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedOrder(null)}
          />

          <div className="relative h-full w-full max-w-md bg-white shadow-2xl p-12 overflow-y-auto flex flex-col text-black">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h2 className="text-3xl font-serif italic mb-2">
                  Sorting Dossier
                </h2>
                <p className="text-[10px] uppercase tracking-[0.4em] text-[#9D8461] font-bold">
                  Preparation Stage
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 hover:bg-black hover:text-white transition rounded-full border border-black/5"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 space-y-10">
              {/* Client Profile */}
              <div className="space-y-6">
                <p className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-300 border-b border-black/5 pb-2">
                  Client Details
                </p>
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 bg-[#F9F6F2] flex items-center justify-center rounded-full">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest">
                      {selectedOrder.customer?.fullName ||
                        `${selectedOrder.customer?.firstname || ""} ${selectedOrder.customer?.lastname || ""}`.trim() ||
                        "Private Client"}
                    </p>
                    <p className="text-[10px] text-slate-400 font-medium lowercase">
                      {selectedOrder.customer?.email}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-y-6 gap-x-10 pt-4">
                  <div>
                    <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest flex items-center gap-1">
                      <Phone size={8} /> Phone
                    </p>
                    <p className="text-[10px] font-medium">
                      {selectedOrder.customer?.phone || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest flex items-center gap-1">
                      <Globe size={8} /> Country
                    </p>
                    <p className="text-[10px] font-medium">
                      {selectedOrder.customer?.country || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest flex items-center gap-1">
                      <MapPin size={8} /> State
                    </p>
                    <p className="text-[10px] font-medium">
                      {selectedOrder.customer?.state || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest flex items-center gap-1">
                      <Hash size={8} /> City
                    </p>
                    <p className="text-[10px] font-medium">
                      {selectedOrder.customer?.city || "N/A"}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest">
                    Street Address
                  </p>
                  <p className="text-[10px] font-medium leading-relaxed italic">
                    {selectedOrder.customer?.address || "No address provided"}
                  </p>
                </div>
              </div>

              {/* Manifest */}
              <div className="space-y-4">
                <p className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-300 border-b border-black/5 pb-2">
                  Manifest Breakdown
                </p>
                {selectedOrder.items?.map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-4 items-center bg-[#F9F6F2]/50 p-4 border border-black/[0.02]"
                  >
                    <img
                      src={item.image}
                      className="w-12 h-16 object-cover grayscale"
                      alt=""
                    />
                    <div className="flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest">
                        {item.name}
                      </p>
                      <p className="text-[9px] text-slate-400 uppercase tracking-tighter">
                        Size: {item.size || "OS"} • Qty:{" "}
                        {item.qty || item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-10 border-t border-black/10 mt-10 grid grid-cols-2 gap-4">
              <button
                onClick={() => setSelectedOrder(null)}
                className="flex items-center justify-center gap-3 py-4 border border-black text-[10px] uppercase tracking-widest font-bold hover:bg-black hover:text-white transition-all"
              >
                <ArrowLeft size={14} /> Back
              </button>
              <button
                onClick={() => handleProcess(selectedOrder._id)}
                className="flex items-center justify-center gap-3 py-4 bg-black text-white text-[10px] uppercase tracking-widest font-bold hover:bg-[#9D8461] transition-all shadow-xl"
              >
                Process <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MiraluxeSortingOrders;
