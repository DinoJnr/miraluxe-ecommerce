import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Calendar,
  Clock,
  Eye,
  RotateCcw,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  X,
  Download,
  Archive,
  User,
  Globe,
  Hash,
  Phone,
  Mail,
} from "lucide-react";
import MiraluxeAdminSidebar from "./MiraluxeAdminSidebar";
import MiraluxeAdminTopNav from "./MiraluxeAdminTopNav";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";

const MiraluxeDeliveredOrders = () => {
  const [activeTab, setActiveTab] = useState("Delivered");
  const [deliveredOrders, setDeliveredOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchDelivered = async () => {
    try {
      const res = await axios.get(`${MiraLuxe_Api}/order/delivered-all`);
      setDeliveredOrders(res.data.orders || []);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  useEffect(() => {
    fetchDelivered();
  }, []);

  const handleArchive = async (id) => {
    try {
      await axios.post(`${MiraLuxe_Api}/order/archive/${id}`);
      setDeliveredOrders((prev) =>
        prev.filter((order) => (order._id || order.orderId) !== id),
      );
      if (selectedOrder?._id === id || selectedOrder?.orderId === id)
        setSelectedOrder(null);
    } catch (err) {
      alert("Archiving failed");
    }
  };

  const handleReturnToProcessing = async (id) => {
    try {
      await axios.post(
        `${MiraLuxe_Api}/order/return-to-processing/${id}`,
      );
      setDeliveredOrders((prev) =>
        prev.filter((order) => (order._id || order.orderId) !== id),
      );
      if (selectedOrder?._id === id || selectedOrder?.orderId === id)
        setSelectedOrder(null);
    } catch (err) {
      alert("Return to processing failed");
    }
  };

  const handleArchiveAll = async () => {
    try {
      await axios.post(`${MiraLuxe_Api}/order/archive-all`);
      setDeliveredOrders([]);
    } catch (err) {
      alert("Bulk archive failed");
    }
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
              <span className="text-[10px] uppercase tracking-[0.5em] text-green-600 mb-2 block font-bold">
                Final Stage: Success
              </span>
              <h1 className="text-4xl font-serif italic">Delivered Archive</h1>
            </div>

            <div className="flex gap-4">
              <button className="flex items-center gap-3 px-6 py-3 border border-black/10 bg-white text-[9px] uppercase tracking-widest font-bold hover:bg-black hover:text-white transition-all">
                <Download size={14} /> Export Manifest
              </button>
              <button
                onClick={handleArchiveAll}
                className="flex items-center gap-3 bg-black text-white px-6 py-3 text-[9px] uppercase tracking-widest font-bold hover:bg-[#9D8461] transition-all shadow-lg"
              >
                <Archive size={14} /> Archive All
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {deliveredOrders.map((order) => (
              <div
                key={order._id || order.orderId}
                className="bg-white border border-black/[0.03] p-8 flex items-center justify-between group hover:shadow-xl transition-all duration-500"
              >
                <div className="flex gap-16 items-center">
                  <div>
                    <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                      Delivered ID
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
                      Total Paid
                    </p>
                    <p className="text-lg font-serif italic text-black">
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
                      handleReturnToProcessing(order._id || order.orderId)
                    }
                    className="p-3 border border-black/5 text-slate-400 hover:bg-black hover:text-white transition rounded-full"
                    title="Re-open/Return"
                  >
                    <RotateCcw size={16} />
                  </button>
                  <div className="p-3 bg-green-50 text-green-600 rounded-full border border-green-100">
                    <CheckCircle2 size={16} />
                  </div>
                </div>
              </div>
            ))}

            {deliveredOrders.length === 0 && (
              <div className="py-40 text-center border border-dashed border-black/10">
                <ShieldCheck
                  size={40}
                  className="mx-auto text-slate-200 mb-4"
                  strokeWidth={1}
                />
                <p className="font-serif italic text-xl text-slate-400">
                  All acquisitions successfully fulfilled.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-[9999] flex justify-end">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedOrder(null)}
          />

          <div className="relative h-full w-full max-w-md bg-white shadow-2xl p-12 overflow-y-auto flex flex-col text-black border-l border-[#9D8461]/20">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h2 className="text-3xl font-serif italic mb-2 tracking-tighter">
                  Delivery Dossier
                </h2>
                <p className="text-[10px] uppercase tracking-[0.4em] text-green-600 font-bold">
                  Successfully Dispatched
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 border border-black/5 rounded-full hover:bg-black hover:text-white transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <section className="flex-1 space-y-10">
              <div className="bg-[#F9F6F2] p-8 space-y-6 border border-green-100">
                <div className="flex items-center justify-between">
                  <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400">
                    Courier Status
                  </p>
                  <span className="text-[8px] bg-green-600 text-white px-2 py-0.5 uppercase font-bold tracking-widest">
                    Delivered
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-y-4 gap-x-10 pt-2 border-t border-black/5">
                  <div>
                    <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest flex items-center gap-1">
                      <Calendar size={8} /> Date
                    </p>
                    <p className="text-[10px] font-medium">
                      {new Date(
                        selectedOrder.processedAt,
                      ).toLocaleDateString() || selectedOrder.deliveryDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest flex items-center gap-1">
                      <Clock size={8} /> Time
                    </p>
                    <p className="text-[10px] font-medium uppercase">
                      {new Date(
                        selectedOrder.processedAt,
                      ).toLocaleTimeString() || selectedOrder.deliveryTime}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-300 border-b border-black/5 pb-2">
                  Final Destination
                </p>
                <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 bg-[#F9F6F2] flex items-center justify-center rounded-full text-slate-400">
                    <User size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest">
                      {selectedOrder.customer?.fullName ||
                        selectedOrder.customer}
                    </p>
                    <p className="text-[9px] text-slate-400 font-medium italic flex items-center gap-2 mt-1">
                      <Mail size={10} className="text-[#9D8461]" />{" "}
                      {selectedOrder.customer?.email || selectedOrder.email}
                    </p>
                    <p className="text-[9px] text-slate-400 font-medium italic flex items-center gap-2 mt-1">
                      <Phone size={10} className="text-[#9D8461]" />{" "}
                      {selectedOrder.customer?.phone || selectedOrder.phone}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-y-6 gap-x-10 pt-2">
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
                  <div>
                    <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest">
                      Street
                    </p>
                    <p className="text-[10px] font-medium italic leading-tight">
                      {
                        (
                          selectedOrder.customer?.address ||
                          selectedOrder.address ||
                          ""
                        ).split(",")[0]
                      }
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-300 border-b border-black/5 pb-2">
                  Acquired Manifest
                </p>
                {selectedOrder.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-4 items-center opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                  >
                    <img
                      src={item.image}
                      className="w-12 h-16 object-cover"
                      alt=""
                    />
                    <div className="flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest">
                        {item.name}
                      </p>
                      <p className="text-[9px] text-slate-400 uppercase tracking-tighter">
                        Paid: ₦{item.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="pt-10 border-t border-black/10 mt-10 grid grid-cols-2 gap-4">
              <button
                onClick={() =>
                  handleReturnToProcessing(
                    selectedOrder._id || selectedOrder.orderId,
                  )
                }
                className="flex items-center justify-center gap-3 py-4 border border-black text-[10px] uppercase tracking-widest font-bold hover:bg-black hover:text-white transition-all"
              >
                <RotateCcw size={14} /> Re-Open
              </button>
              <button
                onClick={() =>
                  handleArchive(selectedOrder._id || selectedOrder.orderId)
                }
                className="flex items-center justify-center gap-3 py-4 bg-black text-white text-[10px] uppercase tracking-widest font-bold hover:bg-[#9D8461] transition-all shadow-xl"
              >
                Archive Permanent <Archive size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MiraluxeDeliveredOrders;
