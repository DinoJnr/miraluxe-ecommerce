import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  ShoppingCart,
  Truck,
  RotateCcw,
  ChevronDown,
  ChevronRight,
  MessageSquare,
} from "lucide-react";

const MiraluxeAdminSidebar = ({ activeTab, setActiveTab }) => {
  const navigate = useNavigate();
  const [openOrders, setOpenOrders] = useState(false);
  const [openTracking, setOpenTracking] = useState(false);
  const [openInquiries, setOpenInquiries] = useState(false);

  const handleNavigation = (tabName, path) => {
    setActiveTab(tabName);
    navigate(path);
  };

  return (
    <aside className="w-72 bg-[#1A1A1A] text-white h-screen sticky top-0 flex flex-col border-r border-white/5 shadow-2xl">
      <div className="p-8 border-b border-white/5">
        <h2 className="text-2xl font-serif italic tracking-tighter">
          MiraLuxe
        </h2>
        <p className="text-[8px] uppercase tracking-[0.4em] text-[#9D8461] mt-1 font-bold">
          Atelier Management
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2 mt-4 custom-scrollbar">
        <NavItem
          icon={<LayoutDashboard size={18} />}
          label="Dashboard"
          active={activeTab === "Dashboard"}
          onClick={() =>
            handleNavigation("Dashboard", "/miraluxe/admin/dashboard")
          }
        />
        <NavItem
          icon={<Package size={18} />}
          label="All Products"
          active={activeTab === "All Products"}
          onClick={() =>
            handleNavigation("All Products", "/miraluxe/admin/allproducts")
          }
        />
        <NavItem
          icon={<PlusCircle size={18} />}
          label="Add Product"
          active={activeTab === "Add Product"}
          onClick={() =>
            handleNavigation("Add Product", "/miraluxe/admin/addproduct")
          }
        />

        {/* --- ORDERS DROPDOWN --- */}
        <div>
          <button
            onClick={() => setOpenOrders(!openOrders)}
            className="w-full flex items-center justify-between px-4 py-3 text-slate-400 hover:text-white transition-all"
          >
            <div className="flex items-center gap-4">
              <ShoppingCart size={18} />
              <span className="text-[11px] uppercase tracking-widest font-medium">
                Orders
              </span>
            </div>
            {openOrders ? (
              <ChevronDown size={14} />
            ) : (
              <ChevronRight size={14} />
            )}
          </button>

          {openOrders && (
            <div className="ml-10 space-y-1 border-l border-white/10 pl-4 mb-4 animate-in fade-in slide-in-from-top-1">
              <SubNavItem
                label="All Orders"
                onClick={() =>
                  handleNavigation("All Orders", "/miraluxe/admin/allorders")
                }
              />
              <SubNavItem
                label="Pending Orders"
                onClick={() =>
                  handleNavigation(
                    "Pending Orders",
                    "/miraluxe/admin/pendingorders",
                  )
                }
              />
            </div>
          )}
        </div>

        {/* --- TRACKING DROPDOWN --- */}
        <div>
          <button
            onClick={() => setOpenTracking(!openTracking)}
            className="w-full flex items-center justify-between px-4 py-3 text-slate-400 hover:text-white transition-all"
          >
            <div className="flex items-center gap-4">
              <Truck size={18} />
              <span className="text-[11px] uppercase tracking-widest font-medium">
                Orders Tracking
              </span>
            </div>
            {openTracking ? (
              <ChevronDown size={14} />
            ) : (
              <ChevronRight size={14} />
            )}
          </button>

          {openTracking && (
            <div className="ml-10 space-y-1 border-l border-white/10 pl-4 mb-4 animate-in fade-in slide-in-from-top-1">
              <SubNavItem
                label="Order Sorting"
                onClick={() =>
                  handleNavigation(
                    "Order Sorting",
                    "/miraluxe/admin/ordersorting",
                  )
                }
              />
              <SubNavItem
                label="Order Processing"
                onClick={() =>
                  handleNavigation(
                    "Processing",
                    "/miraluxe/admin/orderprocessing",
                  )
                }
              />
              <SubNavItem
                label="Order Delivered"
                onClick={() =>
                  handleNavigation("Delivered", "/miraluxe/admin/orderdelivery")
                }
              />
              <SubNavItem
                label="Order Received"
                onClick={() =>
                  handleNavigation("Received", "/miraluxe/admin/orderpicked")
                }
              />
            </div>
          )}
        </div>

        {/* --- INQUIRIES DROPDOWN --- */}
        <div>
          <button
            onClick={() => setOpenInquiries(!openInquiries)}
            className="w-full flex items-center justify-between px-4 py-3 text-slate-400 hover:text-white transition-all"
          >
            <div className="flex items-center gap-4">
              <MessageSquare size={18} />
              <span className="text-[11px] uppercase tracking-widest font-medium">
                Inquiries
              </span>
            </div>
            {openInquiries ? (
              <ChevronDown size={14} />
            ) : (
              <ChevronRight size={14} />
            )}
          </button>

          {openInquiries && (
            <div className="ml-10 space-y-1 border-l border-white/10 pl-4 mb-4 animate-in fade-in slide-in-from-top-1">
              <SubNavItem
                label="Pending Inquiries"
                onClick={() =>
                  handleNavigation(
                    "Pending Inquiries",
                    "/miraluxe/admin/pendinginquiry",
                  )
                }
              />
              <SubNavItem
                label="Sorted Inquiries"
                onClick={() =>
                  handleNavigation(
                    "Sorted Inquiries",
                    "/miraluxe/admin/sortedinquiry",
                  )
                }
              />
            </div>
          )}
        </div>

        <NavItem
          icon={<RotateCcw size={18} />}
          label="Order Return"
          active={activeTab === "Order Return"}
          onClick={() =>
            handleNavigation("Order Return", "/miraluxe/admin/dashboard")
          }
        />
      </nav>
    </aside>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-4 py-3 rounded-sm transition-all duration-300 ${active ? "bg-[#9D8461] text-white" : "text-slate-400 hover:text-white hover:bg-white/5"}`}
  >
    {icon}
    <span className="text-[11px] uppercase tracking-widest font-medium">
      {label}
    </span>
  </button>
);

const SubNavItem = ({ label, onClick }) => (
  <button
    onClick={onClick}
    className="w-full text-left py-2 text-[10px] uppercase tracking-widest text-slate-500 hover:text-[#9D8461] transition-colors"
  >
    {label}
  </button>
);

export default MiraluxeAdminSidebar;
