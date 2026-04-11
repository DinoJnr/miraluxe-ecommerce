import React, { useState, useEffect } from "react";
import axios from "axios";
import MiraluxeAdminSidebar from "./MiraluxeAdminSidebar";
import MiraluxeAdminTopNav from "./MiraluxeAdminTopNav";
import {
  DollarSign,
  ShoppingBag,
  Clock,
  PackageCheck,
  XCircle,
  RotateCcw,
  TrendingUp,
  Users,
} from "lucide-react";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";

const MiraluxeAdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const [metrics, setMetrics] = useState({
    totalRevenue: 0,
    deliveredQty: 0,
    pendingOrders: 0,
    rejectedOrders: 0,
    pendingInquiries: 0,
    sortedInquiries: 0,
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get(
          `${MiraLuxe_Api}/upload/dashboard-stats`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
          },
        );

        if (response.data.success) {
          setMetrics(response.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch atelier metrics:", error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#FDFCFB]">
      <MiraluxeAdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col">
        <MiraluxeAdminTopNav adminName="MiraLuxe Chief" adminId="#ML-8824" />

        <main className="p-10 animate-in fade-in duration-700">
          <div className="mb-10">
            <h2 className="text-3xl font-serif italic text-[#1A1A1A]">
              Atelier Overview
            </h2>
            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mt-2">
              Real-time performance metrics for the current season
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <DashboardCard
              label="Total Revenue"
              value={`₦${metrics.totalRevenue.toLocaleString()}`}
              icon={<DollarSign size={20} />}
              trend="Gross"
              color="text-green-600"
            />

            <DashboardCard
              label="Items Delivered"
              value={metrics.deliveredQty}
              icon={<PackageCheck size={20} />}
              trend="Units"
              color="text-blue-600"
            />

            <DashboardCard
              label="Pending Orders"
              value={metrics.pendingOrders}
              icon={<Clock size={20} />}
              trend="Active"
              color="text-[#9D8461]"
            />

            <DashboardCard
              label="Orders Rejected"
              value={metrics.rejectedOrders}
              icon={<XCircle size={20} />}
              trend="Flagged"
              color="text-red-500"
            />

            <DashboardCard
              label="Pending Inquiry"
              value={metrics.pendingInquiries}
              icon={<TrendingUp size={20} />}
              trend="New"
              color="text-purple-600"
            />
            <DashboardCard
              label="Sorted Inquiries"
              value={metrics.sortedInquiries}
              icon={<Users size={20} />}
              trend="Archived"
              color="text-slate-600"
            />
          </div>

          <div className="mt-12 bg-white border border-black/5 p-8 shadow-sm rounded-sm">
            <h3 className="text-[11px] uppercase tracking-[0.4em] font-bold mb-6 border-b border-black/5 pb-4">
              Latest Activity
            </h3>
            <div className="space-y-6">
              <ActivityRow
                customer="Ebube Okafor"
                action="Purchased Cashmere Overcoat"
                time="2 mins ago"
                price="₦1,250,000"
              />
              <ActivityRow
                customer="Sarah Jenkins"
                action="Initiated Return (Size Issue)"
                time="15 mins ago"
                price="₦400,000"
              />
              <ActivityRow
                customer="Musa Bello"
                action="Order Received"
                time="1 hour ago"
                price="₦3,400,000"
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const DashboardCard = ({ label, value, icon, trend, color }) => (
  <div className="bg-white p-6 border border-black/5 shadow-sm hover:shadow-md transition-all duration-500 group">
    <div className="flex justify-between items-start mb-4">
      <div
        className={`p-3 rounded-sm bg-[#F9F6F2] ${color} transition-transform group-hover:scale-110 duration-500`}
      >
        {icon}
      </div>
      <span className="text-[9px] font-bold px-2 py-1 bg-slate-50 text-slate-400 uppercase tracking-tighter">
        {trend}
      </span>
    </div>
    <div>
      <p className="text-[9px] uppercase tracking-[0.2em] text-slate-400 font-bold mb-1">
        {label}
      </p>
      <h3 className="text-2xl font-serif italic text-[#1A1A1A]">{value}</h3>
    </div>
  </div>
);

const ActivityRow = ({ customer, action, time, price }) => (
  <div className="flex justify-between items-center text-[10px] tracking-widest uppercase">
    <div>
      <span className="font-bold text-black">{customer}</span>
      <span className="text-slate-400 mx-2">—</span>
      <span className="text-slate-500">{action}</span>
    </div>
    <div className="flex gap-10 items-center">
      <span className="text-slate-300 text-[8px]">{time}</span>
      <span className="font-serif italic text-black text-xs">{price}</span>
    </div>
  </div>
);

export default MiraluxeAdminDashboard;
