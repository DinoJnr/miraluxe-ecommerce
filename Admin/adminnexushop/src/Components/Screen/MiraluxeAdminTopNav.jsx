import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, Bell, Search, Settings, LogOut, Menu } from "lucide-react";

const MiraluxeAdminTopNav = () => {
  const navigate = useNavigate();
  const [adminData, setAdminData] = useState({
    name: "Admin",
    id: "ML-0000",
  });

  useEffect(() => {
    const storedName = localStorage.getItem("adminName");
    const storedId = localStorage.getItem("adminId");

    if (storedName && storedId) {
      setAdminData({ name: storedName, id: storedId });
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/miraluxe/admin/login");
  };

  const handleProfileClick = () => {
    navigate("/miraluxe/admin/profile");
  };

  return (
    <header className="h-24 bg-white border-b border-black/5 flex items-center justify-between px-10 sticky top-0 z-40">
      <div className="flex items-center gap-6">
        <div className="hidden sm:block">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#9D8461] font-bold mb-1">
            Atelier Command • 2026
          </p>
          <h1 className="text-xl font-serif italic text-[#1A1A1A]">
            Good Day, {adminData.name}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] font-bold uppercase tracking-widest text-black">
              ID: {adminData.id}
            </p>
            <p className="text-[9px] text-[#9D8461] uppercase tracking-tighter font-semibold">
              Super Admin Access
            </p>
          </div>

          <div className="relative group">
            <button className="w-12 h-12 rounded-full bg-[#1A1A1A] flex items-center justify-center border-2 border-transparent group-hover:border-[#9D8461] transition-all duration-500 shadow-inner">
              <User size={22} className="text-[#F9F6F2]" strokeWidth={1.5} />
            </button>

            <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-black/5 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2 rounded-sm">
              <button
                onClick={handleProfileClick}
                className="w-full text-left px-4 py-2 text-[10px] uppercase tracking-widest hover:bg-[#F9F6F2] flex items-center gap-3 transition-colors"
              >
                <User size={14} /> Profile
              </button>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-[10px] uppercase tracking-widest hover:bg-red-50 text-red-600 flex items-center gap-3 transition-colors"
              >
                <LogOut size={14} /> Log Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default MiraluxeAdminTopNav;
