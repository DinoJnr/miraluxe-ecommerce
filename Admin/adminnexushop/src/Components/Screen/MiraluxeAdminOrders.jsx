import React, { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  Eye,
  Download,
  X,
  User,
  Search,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  CreditCard,
  Hash,
  Globe,
} from "lucide-react";
import MiraluxeAdminSidebar from "./MiraluxeAdminSidebar";
import MiraluxeAdminTopNav from "./MiraluxeAdminTopNav";
import axios from "axios";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";
const MiraluxeAdminOrders = () => {
  const [activeTab, setActiveTab] = useState("Orders");
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${MiraLuxe_Api}/order/allorders`);
        if (res.data.success) {
          setOrders(res.data.orders);
        }
      } catch (err) {
        console.error("Backend error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getCustomerName = (cust) => {
    if (!cust) return "Unknown Client";
    return typeof cust === "object" ? cust.fullName : cust;
  };

  const filteredOrders = orders.filter((order) => {
    const name = getCustomerName(order.customer).toLowerCase();
    const ref = (order.orderId || order.paymentReference || "").toLowerCase();
    const term = searchTerm.toLowerCase();
    return name.includes(term) || ref.includes(term);
  });

  return (
    <div className="bg-[#F9F6F2] min-h-screen flex relative overflow-x-hidden">
      <MiraluxeAdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col">
        <MiraluxeAdminTopNav adminName="MiraLuxe Curator" adminId="#ML-8824" />

        <main className="p-10 max-w-7xl w-full mx-auto">
          {/* Header & Search */}
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-[10px] uppercase tracking-[0.5em] text-[#9D8461] mb-2 block font-bold">
                Archives
              </span>
              <h1 className="text-4xl font-serif italic text-black">
                Acquisition Logs
              </h1>
            </div>

            <div className="flex gap-4">
              <div className="relative">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                  size={14}
                />
                <input
                  type="text"
                  placeholder="Search Client or Ref..."
                  className="pl-12 pr-6 py-3 bg-white border border-black/5 outline-none text-[9px] uppercase tracking-widest w-64 focus:border-black transition-all shadow-sm font-bold"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="flex items-center gap-3 px-6 py-3 border border-black/10 bg-white text-[9px] uppercase tracking-widest font-bold hover:border-black transition-all shadow-sm">
                <Download size={14} /> Export Archive
              </button>
            </div>
          </div>

          {/* Orders List */}
          <div className="space-y-4">
            {loading ? (
              <p className="text-center font-serif italic py-20 text-slate-400">
                Accessing secure archives...
              </p>
            ) : filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <div
                  key={order._id || order.orderId}
                  className="bg-white border border-black/[0.03] p-8 flex items-center justify-between group hover:shadow-xl transition-all duration-500"
                >
                  <div className="flex gap-16 items-center text-black">
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                        Ref.
                      </p>
                      <p className="text-xs font-bold tracking-tighter">
                        #{order.orderId || order.paymentReference || "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                        Client
                      </p>
                      <p className="text-xs font-medium uppercase tracking-widest">
                        {getCustomerName(order.customer)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                        Timestamp
                      </p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-tighter font-medium">
                        {order.date ||
                          new Date(order.createdAt).toLocaleDateString()}{" "}
                        •{" "}
                        {order.time ||
                          new Date(order.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-12 text-black">
                    <div className="text-right">
                      <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                        Value
                      </p>
                      <p className="text-lg font-serif italic text-[#9D8461]">
                        ₦{order.totalAmount?.toLocaleString()}
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="flex items-center gap-3 px-6 py-3 bg-black text-white text-[9px] uppercase tracking-[0.3em] font-bold hover:bg-[#9D8461] transition-all"
                    >
                      View Dossier <Eye size={12} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center font-serif italic py-20 text-slate-400">
                No records found matching your search.
              </p>
            )}
          </div>
        </main>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedOrder(null)}
          />

          <div className="relative h-full w-full max-w-md bg-white shadow-2xl p-12 overflow-y-auto animate-in slide-in-from-right duration-500 text-black">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h2 className="text-3xl font-serif italic mb-2 text-black">
                  Order Dossier
                </h2>
                <p className="text-[10px] uppercase tracking-[0.4em] text-[#9D8461] font-bold">
                  Comprehensive Log Entry
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 hover:bg-black hover:text-white transition rounded-full text-black"
              >
                <X size={20} />
              </button>
            </div>

            <section className="space-y-12">
              <div className="space-y-6">
                <p className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-300 border-b border-black/5 pb-2">
                  Client Identity
                </p>
                <div className="flex gap-4 items-center">
                  <div className="w-14 h-14 bg-[#F9F6F2] flex items-center justify-center rounded-full text-[#9D8461]">
                    <User size={24} strokeWidth={1} />
                  </div>
                  <div>
                    <p className="text-base font-bold uppercase tracking-widest">
                      {getCustomerName(selectedOrder.customer)}
                    </p>
                    <div className="flex items-center gap-2 text-slate-400 mt-1">
                      <Mail size={12} />
                      <p className="text-[10px] font-medium lowercase">
                        {typeof selectedOrder.customer === "object"
                          ? selectedOrder.customer?.email
                          : selectedOrder.email}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-300 border-b border-black/5 pb-2">
                  Shipping Logistics
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <p className="text-[8px] text-slate-400 uppercase font-bold tracking-widest flex items-center gap-1">
                      <Phone size={10} /> Phone
                    </p>
                    <p className="text-[10px] font-medium">
                      {selectedOrder.customer?.phone ||
                        selectedOrder.phone ||
                        "N/A"}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[8px] text-slate-400 uppercase font-bold tracking-widest flex items-center gap-1">
                      <Globe size={10} /> Country
                    </p>
                    <p className="text-[10px] font-medium">
                      {selectedOrder.customer?.country ||
                        selectedOrder.country ||
                        "N/A"}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[8px] text-slate-400 uppercase font-bold tracking-widest flex items-center gap-1">
                      <MapPin size={10} /> State
                    </p>
                    <p className="text-[10px] font-medium">
                      {selectedOrder.customer?.state ||
                        selectedOrder.state ||
                        "N/A"}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[8px] text-slate-400 uppercase font-bold tracking-widest flex items-center gap-1">
                      <Hash size={10} /> City
                    </p>
                    <p className="text-[10px] font-medium uppercase tracking-tighter">
                      {selectedOrder.customer?.city ||
                        selectedOrder.city ||
                        "N/A"}
                    </p>
                  </div>
                </div>
                <div className="pt-2">
                  <p className="text-[8px] text-slate-400 uppercase font-bold mb-1 tracking-widest">
                    Street Address
                  </p>
                  <p className="text-[11px] font-light leading-relaxed italic text-slate-700">
                    {selectedOrder.customer?.address || selectedOrder.address}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-300 border-b border-black/5 pb-2">
                  Manifest Breakdown
                </p>
                <div className="space-y-4">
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
                        <p className="text-[9px] text-slate-400 uppercase mt-1 tracking-tighter">
                          Size: {item.size} • Qty: {item.qty} • ₦
                          {item.price?.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-10 border-t border-black/5">
                <div className="flex justify-between items-end mb-8">
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    Settlement Total
                  </span>
                  <span className="text-3xl font-serif italic text-[#9D8461]">
                    ₦{selectedOrder.totalAmount?.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-2 text-[9px] uppercase tracking-[0.4em] font-bold text-[#9D8461] opacity-60">
                  <ShieldCheck size={14} /> Immutable Record Verified
                </div>
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
};

export default MiraluxeAdminOrders;
