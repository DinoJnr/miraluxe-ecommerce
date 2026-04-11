import React, { useState, useEffect } from "react";
import axios from "axios";
import MiraluxeAdminSidebar from "./MiraluxeAdminSidebar";
import MiraluxeAdminTopNav from "./MiraluxeAdminTopNav";
import {
  FileText,
  X,
  User,
  Clock,
  ChevronRight,
  CheckCircle,
  Calendar,
  RotateCcw,
} from "lucide-react";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";

const SortedInquiries = () => {
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [activeTab, setActiveTab] = useState("Sorted Inquiries");
  const [sortedInquiries, setSortedInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSorted = async () => {
      try {
        const response = await axios.get(
          `${MiraLuxe_Api}/user/inquiriesresolved`,
        );
        setSortedInquiries(response.data.inquiries);
      } catch (error) {
        console.error("Archive Retrieval Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSorted();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#F9F6F2]">
      <MiraluxeAdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col">
        <MiraluxeAdminTopNav adminName="MiraLuxe Curator" adminId="#ML-8824" />

        <main className="p-8">
          <div className="mb-10 flex justify-between items-end">
            <div>
              <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-slate-400 mb-2 font-bold">
                <span>Concierge</span>
                <ChevronRight size={10} />
                <span>Archive</span>
              </div>
              <h1 className="text-3xl font-serif italic text-[#1A1A1A]">
                Sorted Inquiries
              </h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mt-1">
                Historical records of resolved client communications
              </p>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 bg-white border border-black/5 rounded-full shadow-sm">
              <CheckCircle size={14} className="text-[#9D8461]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]">
                {sortedInquiries.length} Dossiers Solved
              </span>
            </div>
          </div>

          <div className="bg-white border border-black/5 shadow-sm rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#1A1A1A] text-white">
                  <th className="p-4 text-[9px] uppercase tracking-widest font-bold">
                    Ref ID
                  </th>
                  <th className="p-4 text-[9px] uppercase tracking-widest font-bold">
                    Client
                  </th>
                  <th className="p-4 text-[9px] uppercase tracking-widest font-bold">
                    Closed On
                  </th>
                  <th className="p-4 text-[9px] uppercase tracking-widest font-bold text-right">
                    View History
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
                      Accessing Vault...
                    </td>
                  </tr>
                ) : (
                  sortedInquiries.map((inq) => (
                    <tr
                      key={inq._id}
                      className="hover:bg-slate-50 transition-colors group text-slate-600"
                    >
                      <td className="p-4 text-xs font-mono text-slate-400">
                        #{inq._id.slice(-6).toUpperCase()}
                      </td>
                      <td className="p-4">
                        <p className="text-[11px] font-bold uppercase tracking-tight text-black">
                          {inq.firstName} {inq.lastName}
                        </p>
                        <p className="text-[10px] font-light">{inq.email}</p>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-tighter">
                          <Calendar size={12} className="text-[#9D8461]" />
                          {new Date(inq.updatedAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => setSelectedInquiry(inq)}
                          className="inline-flex items-center gap-2 text-[9px] uppercase tracking-widest font-bold border-b border-black py-1 hover:text-[#9D8461] hover:border-[#9D8461] transition-all"
                        >
                          Open Log <FileText size={12} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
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
            <div className="p-8 border-b border-black/5 flex justify-between items-center bg-[#F9F6F2]">
              <div>
                <h2 className="text-xl font-serif italic">Archive Dossier</h2>
                <p className="text-[8px] uppercase tracking-[0.2em] text-[#9D8461] mt-1 font-bold">
                  Resolution Complete
                </p>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="p-2 hover:bg-black/5 rounded-full transition-colors text-black"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-10">
              <div className="flex items-center gap-4 border-b border-black/5 pb-8">
                <div className="w-12 h-12 bg-[#1A1A1A] rounded-full flex items-center justify-center text-[#9D8461] shadow-lg">
                  <User size={24} strokeWidth={1} />
                </div>
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-widest">
                    {selectedInquiry.firstName} {selectedInquiry.lastName}
                  </h3>
                  <p className="text-[10px] text-[#9D8461] font-light italic">
                    {selectedInquiry.email}
                  </p>
                </div>
              </div>

              <div className="space-y-8 relative before:absolute before:left-3 before:top-4 before:bottom-4 before:w-[1px] before:bg-slate-200">
                {/* Original Message */}
                <div className="relative pl-10">
                  <div className="absolute left-0 top-1 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center z-10 text-slate-400">
                    <Clock size={12} />
                  </div>
                  <label className="text-[8px] uppercase tracking-widest text-slate-400 font-bold block mb-2">
                    Original Inquiry •{" "}
                    {new Date(selectedInquiry.createdAt).toLocaleDateString()}
                  </label>
                  <div className="bg-[#F9F6F2] p-5 border border-black/5 rounded-sm">
                    <p className="text-xs italic text-slate-600 font-serif leading-relaxed">
                      "{selectedInquiry.originalMessage}"
                    </p>
                  </div>
                </div>

                <div className="relative pl-10">
                  <div className="absolute left-0 top-1 w-6 h-6 bg-[#1A1A1A] rounded-full flex items-center justify-center z-10 text-[#9D8461]">
                    <CheckCircle size={12} />
                  </div>
                  <label className="text-[8px] uppercase tracking-widest text-slate-400 font-bold block mb-2">
                    Concierge Response •{" "}
                    {new Date(selectedInquiry.updatedAt).toLocaleDateString()}
                  </label>
                  <div className="bg-[#1A1A1A] p-5 text-white rounded-sm shadow-xl">
                    <p className="text-xs italic font-light leading-relaxed">
                      "
                      {selectedInquiry.conciergeReply ||
                        "No reply text archived."}
                      "
                    </p>
                    <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                      <span className="text-[8px] uppercase tracking-widest text-[#9D8461] font-bold">
                        MiraLuxe Curator
                      </span>
                      <span className="text-[8px] uppercase tracking-widest text-white/40">
                        Reference #ML-
                        {selectedInquiry._id.slice(-4).toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-black/5 bg-[#F9F6F2]">
              <button
                onClick={() => setSelectedInquiry(null)}
                className="w-full py-4 bg-white border border-black text-black flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-black hover:text-white transition-all shadow-sm"
              >
                Close Archive
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SortedInquiries;
