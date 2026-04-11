import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";
const Miraluxeadminlogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await axios.post(`${MiraLuxe_Api}/admin/login`, {
        email: formData.email,
        password: formData.password,
      });

      if (response.status === 200) {
        localStorage.setItem("adminToken", response.data.token);

        localStorage.setItem("adminId", response.data.adminId);
        localStorage.setItem(
          "adminName",
          response.data.fullName || "MiraLuxe Admin",
        );
        localStorage.setItem("adminEmail", response.data.email);

        localStorage.setItem("adminUser", JSON.stringify(response.data));

        navigate("/miraluxe/admin/dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid credentials. Access Denied.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#F9F6F2] min-h-screen flex flex-col">
      <main className="flex-1 flex flex-col justify-center items-center px-6 pt-20">
        <button
          onClick={() => navigate("/")}
          className="mb-8 flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-slate-400 hover:text-black transition group"
        >
          <ArrowLeft
            size={14}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Return to Store
        </button>

        <div className="w-full max-w-[400px] bg-white p-10 md:p-14 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.08)] border border-black/5 rounded-sm relative z-10">
          <header className="mb-12 text-center">
            <div className="inline-block p-4 rounded-full bg-[#F9F6F2] mb-6">
              <ShieldCheck
                size={28}
                strokeWidth={1}
                className="text-[#9D8461]"
              />
            </div>
            <h1 className="text-2xl font-serif italic mb-2 tracking-tight">
              Admin Login
            </h1>
            <p className="text-[9px] uppercase tracking-[0.4em] text-slate-400 font-bold underline decoration-[#9D8461] underline-offset-8">
              Secure Staff Access
            </p>
          </header>

          {/* Error Message Display */}
          {error && (
            <div className="mb-6 p-3 bg-red-50 border-l-2 border-red-400 text-red-600 text-[10px] uppercase tracking-widest font-bold animate-pulse">
              {error}
            </div>
          )}

          <form className="space-y-10" onSubmit={handleLogin}>
            <div className="group border-b border-black/10 focus-within:border-[#9D8461] transition-all duration-500">
              <label className="text-[9px] uppercase tracking-[0.3em] text-slate-400 block mb-1 font-bold">
                Identification
              </label>
              <div className="flex items-center">
                <Mail size={14} className="text-slate-300 mr-3" />
                <input
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInput}
                  className="w-full bg-transparent py-3 outline-none text-sm font-light"
                  placeholder="admin@miraluxe.com"
                />
              </div>
            </div>

            <div className="group border-b border-black/10 focus-within:border-[#9D8461] transition-all duration-500">
              <div className="flex justify-between items-center mb-1">
                <label className="text-[9px] uppercase tracking-[0.3em] text-slate-400 font-bold">
                  Access Key
                </label>
                <button
                  type="button"
                  onClick={() => navigate("/miraluxe/admin/forgotpassword")}
                  className="text-[8px] uppercase tracking-widest text-[#9D8461] hover:underline"
                >
                  Forgot?
                </button>
              </div>
              <div className="flex items-center">
                <Lock size={14} className="text-slate-300 mr-3" />
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={handleInput}
                  className="w-full bg-transparent py-3 outline-none text-sm font-light tracking-[0.3em]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-300 hover:text-black transition"
                >
                  {showPassword ? (
                    <EyeOff size={16} strokeWidth={1.5} />
                  ) : (
                    <Eye size={16} strokeWidth={1.5} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-5 bg-[#1A1A1A] text-white flex items-center justify-center gap-4 hover:bg-[#9D8461] transition-all duration-700 group relative overflow-hidden"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span className="text-[10px] uppercase tracking-[0.5em] font-bold">
                    Enter Atelier
                  </span>
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-2 transition-transform"
                  />
                </>
              )}
            </button>
          </form>

          <p className="mt-12 text-[8px] uppercase tracking-widest text-slate-300 text-center leading-loose">
            Internal use only. Unauthorized access attempts are <br /> logged
            and reported to security.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Miraluxeadminlogin;
