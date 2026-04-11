import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Eye,
  Check,
  X,
  User,
  MapPin,
  Phone,
  CheckCircle2,
  ShieldAlert,
  Hash,
  Globe,
} from "lucide-react";
import MiraluxeAdminSidebar from "./MiraluxeAdminSidebar";
import MiraluxeAdminTopNav from "./MiraluxeAdminTopNav";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";

const MiraluxePendingOrders = () => {
  const [activeTab, setActiveTab] = useState("Pending");
  const [pendingOrders, setPendingOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchPendingOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${MiraLuxe_Api}/order/pending`);
      setPendingOrders(response.data.orders || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingOrders();
  }, []);

  const handleAccept = async (id) => {
    try {
      await axios.post(`${MiraLuxe_Api}/order/accept-one/${id}`);
      setPendingOrders((prev) => prev.filter((order) => order._id !== id));
      setSelectedOrder(null);
    } catch (error) {
      alert("Validation failed");
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm("Archive this request as rejected?")) return;
    try {
      await axios.post(`${MiraLuxe_Api}/order/reject-one/${id}`);
      setPendingOrders((prev) => prev.filter((order) => order._id !== id));
      setSelectedOrder(null);
    } catch (error) {
      alert("Rejection failed");
    }
  };

  const handleAcceptAll = async () => {
    if (!window.confirm("Authorize all pending acquisitions?")) return;
    try {
      await axios.post(`${MiraLuxe_Api}/order/accept-all`);
      setPendingOrders([]);
    } catch (error) {
      alert("Bulk authorization failed");
    }
  };

  return (
    <div className="bg-[#F9F6F2] min-h-screen flex relative">
      <aside className="w-64 fixed inset-y-0 left-0 z-50 bg-white border-r border-black/5">
        <MiraluxeAdminSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </aside>

      <div className="flex-1 flex flex-col min-w-0 ml-64">
        <MiraluxeAdminTopNav adminName="MiraLuxe Curator" adminId="#ML-8824" />

        <main className="p-10 max-w-7xl w-full mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-[10px] uppercase tracking-[0.5em] text-red-500 mb-2 block font-bold animate-pulse">
                Awaiting Validation
              </span>
              <h1 className="text-4xl font-serif italic text-black">
                Pending Requests
              </h1>
            </div>

            {!loading && pendingOrders.length > 0 && (
              <button
                onClick={handleAcceptAll}
                className="flex items-center gap-3 px-8 py-4 bg-black text-white text-[9px] uppercase tracking-widest font-bold hover:bg-[#9D8461] transition-all shadow-lg"
              >
                Accept All Orders
              </button>
            )}
          </div>

          {loading ? (
            <div className="py-40 text-center italic text-slate-400">
              Synchronizing Ledger...
            </div>
          ) : pendingOrders.length > 0 ? (
            <div className="space-y-6">
              {pendingOrders.map((order) => (
                <div
                  key={order._id}
                  className="bg-white border border-black/[0.03] p-8 flex items-center justify-between group hover:shadow-xl transition-all duration-700"
                >
                  <div className="flex gap-16 items-center text-black">
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                        Ref.
                      </p>
                      <p className="text-xs font-bold tracking-tighter">
                        #{order._id.slice(-6).toUpperCase()}
                      </p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                        Client
                      </p>
                      <p className="text-xs font-medium uppercase tracking-widest">
                        {order.customer?.fullName}
                      </p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                        Total Value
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
                      onClick={() => handleReject(order._id)}
                      className="p-3 border border-red-100 text-red-400 hover:bg-red-500 hover:text-white transition rounded-full shadow-sm"
                    >
                      <X size={16} />
                    </button>
                    <button
                      onClick={() => handleAccept(order._id)}
                      className="p-3 bg-black text-white hover:bg-green-600 transition rounded-full shadow-md"
                    >
                      <Check size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-40 text-center border border-dashed border-black/10 rounded-lg">
              <CheckCircle2
                size={40}
                className="mx-auto text-slate-200 mb-4"
                strokeWidth={1}
              />
              <p className="font-serif italic text-xl text-slate-400">
                Queue Clear. No pending acquisitions.
              </p>
            </div>
          )}
        </main>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedOrder(null)}
          />

          <div className="relative h-full w-full max-w-md bg-white shadow-2xl p-12 overflow-y-auto flex flex-col text-black border-l border-black/5">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h2 className="text-3xl font-serif italic mb-2">
                  Review Request
                </h2>
                <div className="flex items-center gap-2 text-red-500">
                  <ShieldAlert size={12} />
                  <p className="text-[10px] uppercase tracking-[0.4em] font-bold">
                    Verification Required
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 hover:bg-black hover:text-white transition rounded-full duration-300"
              >
                <X size={20} />
              </button>
            </div>

            <section className="flex-1 space-y-12">
              <div className="space-y-6">
                <p className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-300 border-b border-black/5 pb-2">
                  Client Credentials
                </p>
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 bg-[#F9F6F2] flex items-center justify-center rounded-full text-black">
                    <User size={20} strokeWidth={1} />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest">
                      {selectedOrder.customer?.fullName}
                    </p>
                    <p className="text-[10px] text-slate-400 font-medium lowercase">
                      {selectedOrder.customer?.email}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-y-6 gap-x-10 pt-4 border-b border-black/5 pb-6">
                  <div className="space-y-1">
                    <p className="text-[8px] text-slate-400 uppercase font-bold tracking-widest flex items-center gap-1">
                      <Phone size={10} /> Phone
                    </p>
                    <p className="text-[10px] font-medium">
                      {selectedOrder.customer?.phone}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[8px] text-slate-400 uppercase font-bold tracking-widest flex items-center gap-1">
                      <Globe size={10} /> Country
                    </p>
                    <p className="text-[10px] font-medium">
                      {selectedOrder.customer?.country}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[8px] text-slate-400 uppercase font-bold tracking-widest flex items-center gap-1">
                    <MapPin size={10} /> Logistics Route
                  </p>
                  <div className="bg-[#F9F6F2] p-5 border-l-2 border-black">
                    <p className="text-[10px] uppercase font-bold tracking-tight mb-1 text-black">
                      {selectedOrder.customer?.address}
                    </p>
                    <p className="text-[10px] uppercase font-medium text-slate-500 tracking-widest">
                      {selectedOrder.customer?.city},{" "}
                      {selectedOrder.customer?.state}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-300 border-b border-black/5 pb-2">
                  Requested Items
                </p>
                {selectedOrder.items?.map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-4 items-center bg-[#F9F6F2]/50 p-4 border border-black/[0.02]"
                  >
                    <img
                      src={item.image}
                      className="w-12 h-16 object-cover grayscale"
                      alt={item.name}
                    />
                    <div className="flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest">
                        {item.name}
                      </p>
                      <p className="text-[9px] text-slate-400 uppercase mt-1 tracking-tighter">
                        Size: {item.size} • Qty: {item.qty}
                      </p>
                    </div>
                    <p className="text-xs font-serif italic">
                      ₦{item.price?.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <div className="pt-10 border-t border-black/10 mt-10 grid grid-cols-2 gap-4">
              <button
                onClick={() => handleReject(selectedOrder._id)}
                className="flex items-center justify-center gap-3 py-4 border border-red-200 text-red-500 text-[10px] uppercase tracking-widest font-bold hover:bg-red-50 transition-all"
              >
                Reject Order
              </button>
              <button
                onClick={() => handleAccept(selectedOrder._id)}
                className="flex items-center justify-center gap-3 py-4 bg-black text-white text-[10px] uppercase tracking-widest font-bold hover:bg-green-700 transition-all shadow-lg"
              >
                Accept Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MiraluxePendingOrders;
