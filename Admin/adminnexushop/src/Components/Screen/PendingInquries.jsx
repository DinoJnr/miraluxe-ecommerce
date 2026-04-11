import React, { useState, useEffect } from "react";
import axios from "axios";
import MiraluxeAdminSidebar from "./MiraluxeAdminSidebar";
import MiraluxeAdminTopNav from "./MiraluxeAdminTopNav";
import { Eye, X, Send, User, Clock, ChevronRight } from "lucide-react";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";

const PendingInquiries = () => {
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [activeTab, setActiveTab] = useState("Pending Inquiries");
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const response = await axios.get(
          `${MiraLuxe_Api}/user/inquiriespending`,
        );
        setInquiries(response.data.inquiries);
      } catch (error) {
        console.error("Error fetching dossiers:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInquiries();
  }, []);

  const handleSendReply = async () => {
    try {
      await axios.put(
        `${MiraLuxe_Api}/user/inquiry/${selectedInquiry._id}`,
        {
          reply: replyText,
          status: "Resolved",
        },
      );

      setInquiries(inquiries.filter((i) => i._id !== selectedInquiry._id));
      setSelectedInquiry(null);
      setReplyText("");
      alert("Reply sent! Inquiry moved to Sorted.");
    } catch (error) {
      alert("Failed to send reply. Check connection.");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F9F6F2]">
      <MiraluxeAdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col">
        <MiraluxeAdminTopNav adminName="MiraLuxe Curator" adminId="#ML-8824" />

        <main className="p-8">
          <div className="mb-10">
            <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-[#9D8461] mb-2 font-bold">
              <span>Concierge</span>
              <ChevronRight size={10} />
              <span>Pending Dossiers</span>
            </div>
            <h1 className="text-3xl font-serif italic text-[#1A1A1A]">
              New Inquiries
            </h1>
            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mt-1">
              Active requests requiring attention ({inquiries.length})
            </p>
          </div>

          <div className="bg-white border border-black/5 shadow-sm rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#1A1A1A] text-white">
                  <th className="p-4 text-[9px] uppercase tracking-widest font-bold">
                    Ref ID
                  </th>
                  <th className="p-4 text-[9px] uppercase tracking-widest font-bold">
                    Client Name
                  </th>
                  <th className="p-4 text-[9px] uppercase tracking-widest font-bold">
                    Inquiry Type
                  </th>
                  <th className="p-4 text-[9px] uppercase tracking-widest font-bold text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {loading ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="p-10 text-center text-[10px] uppercase tracking-widest animate-pulse"
                    >
                      Scanning Archives...
                    </td>
                  </tr>
                ) : (
                  inquiries.map((inq) => (
                    <tr
                      key={inq._id}
                      className="hover:bg-slate-50 transition-colors group"
                    >
                      <td className="p-4 text-xs font-mono text-slate-400">
                        #{inq._id.slice(-6).toUpperCase()}
                      </td>
                      <td className="p-4">
                        <p className="text-[11px] font-bold uppercase tracking-tight">
                          {inq.firstName} {inq.lastName}
                        </p>
                        <p className="text-[10px] text-slate-400 font-light">
                          {inq.email}
                        </p>
                      </td>
                      <td className="p-4">
                        <span className="text-[9px] uppercase tracking-widest border border-[#9D8461]/30 px-3 py-1 text-[#9D8461] rounded-full font-medium">
                          {inq.subject}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => setSelectedInquiry(inq)}
                          className="inline-flex items-center gap-2 text-[9px] uppercase tracking-widest font-bold border border-black px-4 py-2 hover:bg-black hover:text-white transition-all"
                        >
                          View Dossier <Eye size={12} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            {!loading && inquiries.length === 0 && (
              <div className="p-20 text-center text-slate-400 text-xs italic">
                No pending inquiries. All dossiers have been sorted.
              </div>
            )}
          </div>
        </main>
      </div>

      {selectedInquiry && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedInquiry(null)}
          />

          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
            <div className="p-8 border-b border-black/5 flex justify-between items-center bg-[#1A1A1A] text-white">
              <div>
                <h2 className="text-xl font-serif italic text-[#9D8461]">
                  Inquiry Dossier
                </h2>
                <p className="text-[8px] uppercase tracking-[0.2em] text-slate-400 mt-1">
                  Ref: {selectedInquiry._id}
                </p>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              <div className="flex items-center gap-4 bg-[#F9F6F2] p-5 rounded-sm">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#9D8461] shadow-sm">
                  <User size={24} strokeWidth={1} />
                </div>
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-widest">
                    {selectedInquiry.firstName} {selectedInquiry.lastName}
                  </h3>
                  <p className="text-[10px] text-slate-500 font-light italic">
                    {selectedInquiry.email}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[9px] uppercase tracking-[0.2em] text-[#9D8461] font-bold block border-b border-[#9D8461]/20 pb-2">
                  Client Message
                </label>
                <div className="py-2">
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-2 font-medium">
                    Subject: {selectedInquiry.subject}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-700 italic font-serif">
                    "{selectedInquiry.message}"
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-[8px] text-slate-400 uppercase tracking-widest">
                    <Clock size={10} /> Received{" "}
                    {new Date(selectedInquiry.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-black/5 space-y-4">
                <label className="text-[9px] uppercase tracking-[0.2em] text-slate-500 font-bold block">
                  Concierge Reply
                </label>
                <textarea
                  rows="6"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="w-full bg-[#F9F6F2]/50 border border-black/5 p-4 text-xs font-light focus:border-[#9D8461] focus:bg-white outline-none transition-all resize-none"
                  placeholder="Draft your professional response..."
                />
              </div>
            </div>

            <div className="p-8 border-t border-black/5 bg-[#F9F6F2]">
              <button
                onClick={handleSendReply}
                disabled={!replyText}
                className="w-full py-4 bg-[#1A1A1A] text-white flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#9D8461] transition-all disabled:opacity-20 shadow-lg"
              >
                Send & Move to Sorted <Send size={14} />
              </button>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="w-full mt-4 text-[9px] uppercase tracking-widest text-slate-400 hover:text-black transition-colors py-2"
              >
                Cancel View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PendingInquiries;
