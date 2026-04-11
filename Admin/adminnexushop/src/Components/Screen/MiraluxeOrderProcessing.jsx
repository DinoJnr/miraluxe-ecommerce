import React, { useState, useEffect } from "react";
import axios from "axios"; // Necessary for backend communication
import {
  Calendar,
  Clock,
  Eye,
  Check,
  ArrowLeft,
  Truck,
  ChevronRight,
  RotateCcw,
  PackageCheck,
  X,
  ClipboardList,
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Hash,
} from "lucide-react";
import MiraluxeAdminSidebar from "./MiraluxeAdminSidebar";
import MiraluxeAdminTopNav from "./MiraluxeAdminTopNav";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";

const MiraluxeOrderProcessing = () => {
  const [activeTab, setActiveTab] = useState("Processing");
  const [processingOrders, setProcessingOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${MiraLuxe_Api}/order/sorted-all`);
      setProcessingOrders(res.data.orders || []);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleDispatch = async (id) => {
    try {
      await axios.post(`${MiraLuxe_Api}/order/dispatch/${id}`);
      setProcessingOrders((prev) =>
        prev.filter((order) => (order._id || order.orderId) !== id),
      );
      if (selectedOrder?._id === id || selectedOrder?.orderId === id)
        setSelectedOrder(null);
    } catch (err) {
      alert("Error dispatching order");
    }
  };

  const handleReturnToSorting = async (id) => {
    try {
      await axios.post(`${MiraLuxe_Api}/order/return-to-sorting/${id}`);
      setProcessingOrders((prev) =>
        prev.filter((order) => (order._id || order.orderId) !== id),
      );
      if (selectedOrder?._id === id || selectedOrder?.orderId === id)
        setSelectedOrder(null);
    } catch (err) {
      alert("Error returning order to sorting");
    }
  };

  const handleDispatchAll = async () => {
    try {
      await axios.post(`${MiraLuxe_Api}/order/dispatch-all`);
      setProcessingOrders([]);
    } catch (err) {
      alert("Bulk dispatch failed");
    }
  };

  const handleRejectAllToSorting = async () => {
    try {
      await axios.post(`${MiraLuxe_Api}/order/return-all-to-sorting`);
      setProcessingOrders([]);
    } catch (err) {
      alert("Bulk return failed");
    }
  };

  return (
    <div className="bg-[#F9F6F2] min-h-screen flex relative overflow-x-hidden">
      <MiraluxeAdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col text-black min-w-0">
        <MiraluxeAdminTopNav adminName="MiraLuxe Curator" adminId="#ML-8824" />

        <main className="p-10 max-w-7xl w-full mx-auto">
          {/* Header & Bulk Actions */}
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-[10px] uppercase tracking-[0.5em] text-[#9D8461] mb-2 block font-bold">
                Stage III: Fulfillment
              </span>
              <h1 className="text-4xl font-serif italic">Order Processing</h1>
            </div>

            {processingOrders.length > 0 && (
              <div className="flex gap-4">
                <button
                  onClick={handleRejectAllToSorting}
                  className="flex items-center gap-3 px-6 py-3 border border-black/10 bg-white text-[9px] uppercase tracking-widest font-bold hover:bg-black hover:text-white transition-all"
                >
                  <RotateCcw size={14} /> Back to Sorting
                </button>
                <button
                  onClick={handleDispatchAll}
                  className="flex items-center gap-3 px-6 py-3 bg-black text-white text-[9px] uppercase tracking-widest font-bold hover:bg-[#9D8461] transition-all shadow-lg"
                >
                  <Truck size={14} /> Dispatch All
                </button>
              </div>
            )}
          </div>

          {/* Processing Stream */}
          {processingOrders.length > 0 ? (
            <div className="space-y-4">
              {processingOrders.map((order) => (
                <div
                  key={order._id || order.orderId}
                  className="bg-white border border-black/[0.03] p-8 flex items-center justify-between group hover:shadow-xl transition-all duration-500"
                >
                  <div className="flex gap-16 items-center">
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                        Process ID
                      </p>
                      <p className="text-xs font-bold tracking-tighter">
                        #{order._id?.slice(-6).toUpperCase() || order.orderId}
                      </p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                        Client
                      </p>
                      <p className="text-xs font-medium uppercase tracking-widest">
                        {order.customer?.fullName || order.customer}
                      </p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                        Valuation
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
                      onClick={() =>
                        handleReturnToSorting(order._id || order.orderId)
                      }
                      className="p-3 border border-black/5 text-slate-400 hover:bg-red-500 hover:text-white transition rounded-full"
                    >
                      <RotateCcw size={16} />
                    </button>
                    <button
                      onClick={() => handleDispatch(order._id || order.orderId)}
                      className="p-3 bg-black text-white hover:bg-[#9D8461] transition rounded-full shadow-md"
                    >
                      <PackageCheck size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-40 text-center border border-dashed border-black/10">
              <ClipboardList
                size={40}
                className="mx-auto text-slate-200 mb-4"
                strokeWidth={1}
              />
              <p className="font-serif italic text-xl text-slate-400">
                Packaging Station is Empty.
              </p>
            </div>
          )}
        </main>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-[9999] flex justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-md"
            onClick={() => setSelectedOrder(null)}
          />

          <div className="relative h-full w-full max-w-md bg-white shadow-2xl p-12 overflow-y-auto flex flex-col text-black">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h2 className="text-3xl font-serif italic mb-2">
                  Process Dossier
                </h2>
                <p className="text-[10px] uppercase tracking-[0.4em] text-[#9D8461] font-bold">
                  Quality & Dispatch
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 hover:bg-black hover:text-white transition rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            <section className="flex-1 space-y-10">
              <div className="space-y-6">
                <p className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-300 border-b border-black/5 pb-2">
                  Destination Logistics
                </p>
                <div className="flex gap-4 items-center mb-6">
                  <div className="w-12 h-12 bg-[#F9F6F2] flex items-center justify-center rounded-full">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest">
                      {selectedOrder.customer?.fullName ||
                        selectedOrder.customer}
                    </p>
                    <p className="text-[10px] text-slate-400 font-medium lowercase italic">
                      {selectedOrder.customer?.email || selectedOrder.email}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-y-6 gap-x-10">
                  <div>
                    <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest flex items-center gap-1">
                      <Phone size={8} /> Phone
                    </p>
                    <p className="text-[10px] font-medium">
                      {selectedOrder.customer?.phone || selectedOrder.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest flex items-center gap-1">
                      <Globe size={8} /> Country
                    </p>
                    <p className="text-[10px] font-medium">
                      {selectedOrder.customer?.country || selectedOrder.country}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest flex items-center gap-1">
                      <MapPin size={8} /> State
                    </p>
                    <p className="text-[10px] font-medium">
                      {selectedOrder.customer?.state || selectedOrder.state}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest flex items-center gap-1">
                      <Hash size={8} /> City
                    </p>
                    <p className="text-[10px] font-medium uppercase">
                      {selectedOrder.customer?.city || selectedOrder.city}
                    </p>
                  </div>
                </div>
                <div className="pt-2">
                  <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest">
                    Street Address
                  </p>
                  <p className="text-[10px] font-medium leading-relaxed italic text-slate-600">
                    {selectedOrder.customer?.address || selectedOrder.address}
                  </p>
                </div>
              </div>

              {/* Protocol Checklist */}
              <div className="bg-[#F9F6F2] p-6 border-l-2 border-[#9D8461]">
                <p className="text-[10px] font-bold uppercase tracking-widest mb-4">
                  Packaging Protocol
                </p>
                <div className="space-y-3">
                  {[
                    "Verify Item Condition",
                    "Signature Dust Bag",
                    "Security Seal Applied",
                  ].map((check, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-3 h-3 border border-black/20 rounded-sm"></div>
                      <span className="text-[10px] uppercase tracking-tighter text-slate-600">
                        {check}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Manifest List */}
              <div className="space-y-4">
                <p className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-300 border-b border-black/5 pb-2">
                  Packing List
                </p>
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="flex gap-4 items-center group">
                    <img
                      src={item.image}
                      className="w-14 h-20 object-cover grayscale"
                      alt=""
                    />
                    <div className="flex-1 border-b border-black/[0.05] pb-4">
                      <p className="text-[10px] font-bold uppercase tracking-widest">
                        {item.name}
                      </p>
                      <p className="text-[9px] text-slate-400 uppercase tracking-tighter mt-1">
                        Size: {item.size} • Qty: {item.qty}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="pt-10 border-t border-black/10 mt-10 grid grid-cols-2 gap-4">
              <button
                onClick={() =>
                  handleReturnToSorting(
                    selectedOrder._id || selectedOrder.orderId,
                  )
                }
                className="flex items-center justify-center gap-3 py-4 border border-black text-[10px] uppercase tracking-widest font-bold hover:bg-black hover:text-white transition-all"
              >
                <ArrowLeft size={14} /> Reject
              </button>
              <button
                onClick={() =>
                  handleDispatch(selectedOrder._id || selectedOrder.orderId)
                }
                className="flex items-center justify-center gap-3 py-4 bg-black text-white text-[10px] uppercase tracking-widest font-bold hover:bg-[#9D8461] transition-all shadow-xl"
              >
                Dispatch <Truck size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MiraluxeOrderProcessing;
