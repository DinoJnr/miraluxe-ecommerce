import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  ShieldCheck,
  Lock,
  Mail,
  ArrowRight,
  Check,
  X,
  Hash,
} from "lucide-react";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";

const Miraluxeadminregister = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    adminId: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    const generateId = () => {
      const prefix = "ML-";
      const randomDigits = Math.floor(1000 + Math.random() * 9000);
      setFormData((prev) => ({ ...prev, adminId: `${prefix}${randomDigits}` }));
    };
    generateId();
  }, []);

  const checks = {
    length: formData.password.length >= 8,
    hasUpper: /[A-Z]/.test(formData.password),
    hasNumber: /[0-9]/.test(formData.password),
    hasSpecial: /[!@#$%^&*]/.test(formData.password),
    match:
      formData.password === formData.confirmPassword &&
      formData.confirmPassword !== "",
  };

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${MiraLuxe_Api}/admin/register`,
        {
          adminId: formData.adminId,
          email: formData.email,
          password: formData.password,
        },
      );

      if (response.status === 201) {
        alert("Admin Registered Successfully");
        navigate("/miraluxe/admin/login");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="bg-[#F9F6F2] min-h-screen flex flex-col justify-center items-center px-6">
      <div className="absolute top-12 text-2xl font-serif italic font-bold tracking-tighter">
        MiraLuxe{" "}
        <span className="text-[10px] uppercase tracking-[0.4em] font-sans not-italic ml-2 opacity-50 underline decoration-1 underline-offset-4">
          Admin Portal
        </span>
      </div>

      <div className="w-full max-w-md bg-white p-10 shadow-2xl border border-black/5 rounded-sm">
        <header className="mb-10 text-center">
          <h1 className="text-2xl font-serif italic mb-2">
            Create Admin Account
          </h1>
          <p className="text-[9px] uppercase tracking-[0.3em] text-slate-400">
            Authorized Personnel Only
          </p>
        </header>

        <form className="space-y-8" onSubmit={handleSubmit}>
          <div className="relative border-b border-black/10 bg-slate-50/50 px-2 rounded-t-md">
            <label className="text-[9px] uppercase tracking-widest text-[#9D8461] block pt-2 mb-1 font-bold">
              System Generated ID
            </label>
            <div className="flex items-center">
              <Hash size={14} className="text-[#9D8461] mr-3" />
              <input
                name="adminId"
                type="text"
                value={formData.adminId}
                readOnly
                className="w-full bg-transparent py-2 outline-none text-sm font-bold tracking-widest text-black cursor-not-allowed"
              />
            </div>
          </div>

          <div className="relative border-b border-black/10 focus-within:border-[#9D8461] transition-colors">
            <label className="text-[9px] uppercase tracking-widest text-slate-400 block mb-1 font-bold">
              Atelier Email
            </label>
            <div className="flex items-center">
              <Mail size={14} className="text-slate-300 mr-3" />
              <input
                name="email"
                type="email"
                required
                onChange={handleInput}
                className="w-full bg-transparent py-2 outline-none text-sm font-light"
                placeholder="admin@miraluxe.com"
              />
            </div>
          </div>

          <div className="relative border-b border-black/10 focus-within:border-[#9D8461] transition-colors">
            <label className="text-[9px] uppercase tracking-widest text-slate-400 block mb-1 font-bold">
              Secure Password
            </label>
            <div className="flex items-center">
              <Lock size={14} className="text-slate-300 mr-3" />
              <input
                name="password"
                required
                type={showPassword ? "text" : "password"}
                onChange={handleInput}
                className="w-full bg-transparent py-2 outline-none text-sm font-light tracking-widest"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-400 hover:text-black transition"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="relative border-b border-black/10 focus-within:border-[#9D8461] transition-colors">
            <label className="text-[9px] uppercase tracking-widest text-slate-400 block mb-1 font-bold">
              Verify Password
            </label>
            <div className="flex items-center">
              <ShieldCheck
                size={14}
                className={checks.match ? "text-[#9D8461]" : "text-slate-300"}
              />
              <input
                name="confirmPassword"
                required
                type={showConfirmPassword ? "text" : "password"}
                onChange={handleInput}
                className="w-full bg-transparent py-2 outline-none text-sm font-light tracking-widest"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-slate-400 hover:text-black transition"
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="bg-slate-50 p-4 space-y-3 border border-black/5">
            <h4 className="text-[8px] uppercase tracking-widest font-bold text-slate-400 mb-2">
              Security Requirements:
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <ValidationItem label="8+ Characters" active={checks.length} />
              <ValidationItem
                label="Uppercase Letter"
                active={checks.hasUpper}
              />
              <ValidationItem label="One Number" active={checks.hasNumber} />
              <ValidationItem label="Special Char" active={checks.hasSpecial} />
            </div>
            {formData.confirmPassword && (
              <div
                className={`mt-2 text-[9px] uppercase tracking-widest font-bold flex items-center gap-2 ${checks.match ? "text-[#9D8461]" : "text-red-400"}`}
              >
                {checks.match ? <Check size={10} /> : <X size={10} />} Passwords{" "}
                {checks.match ? "Aligned" : "Do Not Match"}
              </div>
            )}
          </div>
          <button
            type="submit"
            disabled={!Object.values(checks).every((v) => v === true)}
            className="w-full py-5 bg-[#1A1A1A] text-white flex items-center justify-center gap-4 hover:bg-[#9D8461] disabled:bg-slate-200 disabled:cursor-not-allowed transition-all duration-500 group shadow-lg"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold">
              Register Admin
            </span>
            <ArrowRight
              size={14}
              className="group-hover:translate-x-2 transition-transform"
            />
          </button>
        </form>

        <p className="mt-8 text-center text-[9px] text-slate-400 uppercase tracking-widest">
          By registering, you agree to the{" "}
          <span className="text-black underline cursor-pointer">
            Security Protocol
          </span>
          .
        </p>
      </div>
    </div>
  );
};

const ValidationItem = ({ label, active }) => (
  <div className="flex items-center gap-2">
    <div
      className={`w-1.5 h-1.5 rounded-full ${active ? "bg-[#9D8461]" : "bg-slate-300"}`}
    />
    <span
      className={`text-[8px] uppercase tracking-widest ${active ? "text-black font-bold" : "text-slate-400"}`}
    >
      {label}
    </span>
  </div>
);

export default Miraluxeadminregister;
