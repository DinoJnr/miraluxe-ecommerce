import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Eye,
  Download,
  ShieldCheck,
  Search,
  FileText,
  X,
  Printer,
  Trash2,
  User,
  Globe,
  MapPin,
  Hash,
  Phone,
  Mail,
  CreditCard,
  RotateCcw,
} from "lucide-react";
import MiraluxeAdminSidebar from "./MiraluxeAdminSidebar";
import MiraluxeAdminTopNav from "./MiraluxeAdminTopNav";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";

const MiraluxeReceivedArchive = () => {
  const [activeTab, setActiveTab] = useState("Received");
  const [archivedOrders, setArchivedOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchArchive = async () => {
    try {
      const res = await axios.get(`${MiraLuxe_Api}/order/archived-all`);
      setArchivedOrders(res.data.orders || []);
    } catch (err) {
      console.error("Vault Access Error:", err);
    }
  };

  useEffect(() => {
    fetchArchive();
  }, []);

  const handleWipeRecord = async (id) => {
    if (
      window.confirm("PERMANENT ACTION: Wipe this acquisition from the vault?")
    ) {
      try {
        await axios.delete(`${MiraLuxe_Api}/order/purge/${id}`);
        setArchivedOrders((prev) =>
          prev.filter((o) => (o._id || o.orderId) !== id),
        );
        setSelectedOrder(null);
      } catch (err) {
        alert("Purge failed. Access Denied.");
      }
    }
  };

  const handleRestore = async (id) => {
    try {
      await axios.post(`${MiraLuxe_Api}/order/restore/${id}`);
      setArchivedOrders((prev) =>
        prev.filter((o) => (o._id || o.orderId) !== id),
      );
      setSelectedOrder(null);
    } catch (err) {
      alert("Restore failed.");
    }
  };

  const filteredOrders = archivedOrders.filter(
    (order) =>
      (order._id || order.orderId)
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (order.customer?.fullName || order.customer)
        .toLowerCase()
        .includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="bg-[#F9F6F2] min-h-screen flex relative">
      <aside className="w-64 fixed inset-y-0 left-0 z-50 bg-white border-r border-black/5">
        <MiraluxeAdminSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </aside>

      <div className="flex-1 flex flex-col text-black min-w-0 ml-64">
        <MiraluxeAdminTopNav adminName="MiraLuxe Curator" adminId="#ML-8824" />

        <main className="p-10 max-w-7xl w-full mx-auto">
          {/* Header & Search */}
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-[10px] uppercase tracking-[0.5em] text-[#9D8461] mb-2 block font-bold">
                Permanent Record
              </span>
              <h1 className="text-4xl font-serif italic text-black">
                Acquisition Vault
              </h1>
            </div>

            <div className="flex gap-4 items-center">
              <div className="relative">
                <Search
                  size={14}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search Vault..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-6 py-3 bg-white border border-black/5 text-[10px] uppercase tracking-widest focus:outline-none focus:border-[#9D8461] transition-all w-64"
                />
              </div>
              <button className="flex items-center gap-3 px-6 py-3 bg-black text-white text-[9px] uppercase tracking-widest font-bold hover:bg-[#9D8461] transition-all shadow-lg">
                <Download size={14} /> Full Audit Export
              </button>
            </div>
          </div>

          {/* Archive List */}
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div
                key={order._id || order.orderId}
                className="bg-white border border-black/[0.03] p-8 flex items-center justify-between group hover:shadow-2xl transition-all duration-700"
              >
                <div className="flex gap-16 items-center">
                  <div>
                    <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                      Archived Ref
                    </p>
                    <p className="text-xs font-bold tracking-tighter">
                      #{order._id?.slice(-8).toUpperCase() || order.orderId}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                      Owner
                    </p>
                    <p className="text-xs font-medium uppercase tracking-widest">
                      {order.customer?.fullName || order.customer}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                      Finalized
                    </p>
                    <p className="text-[10px] text-slate-500 font-medium">
                      {new Date(
                        order.processedAt || order.completionDate,
                      ).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right mr-6">
                    <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                      Lifetime Value
                    </p>
                    <p className="text-lg font-serif italic text-black">
                      ₦{order.totalAmount?.toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="flex items-center gap-3 px-6 py-3 border border-black text-[9px] uppercase tracking-[0.3em] font-bold hover:bg-black hover:text-white transition-all"
                  >
                    View Dossier <Eye size={12} />
                  </button>
                </div>
              </div>
            ))}

            {filteredOrders.length === 0 && (
              <div className="py-40 text-center border border-dashed border-black/10">
                <ShieldCheck
                  size={40}
                  className="mx-auto text-slate-200 mb-4 opacity-30"
                  strokeWidth={1}
                />
                <p className="font-serif italic text-xl text-slate-400">
                  The Vault is currently sealed.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-[9999] flex justify-end">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setSelectedOrder(null)}
          />

          <div className="relative h-full w-full max-w-md bg-white shadow-2xl p-12 overflow-y-auto flex flex-col text-black border-l border-[#9D8461]/20">
            <div className="flex justify-between items-start mb-10">
              <div>
                <h2 className="text-3xl font-serif italic mb-2 tracking-tighter">
                  Closed Dossier
                </h2>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={12} className="text-green-600" />
                  <p className="text-[10px] uppercase tracking-[0.4em] text-slate-400 font-bold font-mono">
                    Immutable ID: {selectedOrder._id || selectedOrder.orderId}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 hover:rotate-90 transition-transform duration-300"
              >
                <X size={24} />
              </button>
            </div>

            <section className="flex-1 space-y-12">
              <div className="bg-[#1A1A1A] p-8 text-white space-y-6">
                <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-[#9D8461]">
                  Settlement Details
                </p>
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3 opacity-70 italic text-[10px] uppercase">
                    <CreditCard size={12} /> Method
                  </div>
                  <span className="text-[10px] font-bold tracking-widest uppercase">
                    {selectedOrder.paymentMethod || "Secured Card"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase tracking-widest opacity-70">
                    Total Value
                  </span>
                  <span className="text-3xl font-serif italic text-[#9D8461]">
                    ₦{selectedOrder.totalAmount?.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-300 border-b border-black/5 pb-2">
                  Client Logistics
                </p>
                <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                  <div className="col-span-2 flex items-center gap-4 bg-[#F9F6F2] p-4">
                    <div className="w-10 h-10 bg-black text-white flex items-center justify-center rounded-full">
                      <User size={18} />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest">
                        {selectedOrder.customer?.fullName ||
                          selectedOrder.customer}
                      </p>
                      <div className="flex items-center gap-2 text-slate-400">
                        <Mail size={10} />{" "}
                        <span className="text-[9px] lowercase italic">
                          {selectedOrder.customer?.email || selectedOrder.email}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest flex items-center gap-1">
                      <Phone size={8} /> Registry Phone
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
                      <MapPin size={8} /> Region
                    </p>
                    <p className="text-[10px] font-medium">
                      {selectedOrder.customer?.state || selectedOrder.state}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest flex items-center gap-1">
                      <Hash size={8} /> Municipality
                    </p>
                    <p className="text-[10px] font-medium uppercase">
                      {selectedOrder.customer?.city || selectedOrder.city}
                    </p>
                  </div>
                </div>
                <div className="p-4 border border-black/[0.03]">
                  <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest">
                    Permanent Address String
                  </p>
                  <p className="text-[10px] font-medium italic text-slate-600">
                    {selectedOrder.customer?.address || selectedOrder.address}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-300 border-b border-black/5 pb-2">
                  Archived Manifest
                </p>
                {selectedOrder.items?.map((item, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <img
                      src={item.image}
                      className="w-12 h-16 object-cover grayscale opacity-30"
                      alt=""
                    />
                    <div className="flex-1 border-b border-black/5 pb-3">
                      <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">
                        {item.name}
                      </p>
                      <p className="text-[9px] text-slate-400 uppercase tracking-tighter">
                        Settlement: ₦{item.price?.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="pt-10 border-t border-black/10 mt-10 grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 py-4 border border-black/10 text-[10px] uppercase tracking-widest font-bold hover:bg-slate-50 transition-all">
                <Printer size={14} /> Print Receipt
              </button>
              <button
                onClick={() =>
                  handleRestore(selectedOrder._id || selectedOrder.orderId)
                }
                className="flex items-center justify-center gap-3 py-4 bg-black text-white text-[10px] uppercase tracking-widest font-bold hover:bg-[#9D8461] transition-all shadow-xl"
              >
                <RotateCcw size={14} /> Restore to Active
              </button>
            </div>

            <button
              onClick={() =>
                handleWipeRecord(selectedOrder._id || selectedOrder.orderId)
              }
              className="mt-8 flex items-center justify-center gap-2 text-[8px] uppercase tracking-[0.4em] text-red-300 hover:text-red-600 transition font-black border border-dashed border-red-50/50 py-2"
            >
              <Trash2 size={12} /> Purge from Registry
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MiraluxeReceivedArchive;
