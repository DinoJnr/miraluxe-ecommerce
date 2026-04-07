import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ShieldCheck, ArrowRight, RefreshCcw, Check, X } from "lucide-react";

const Miraluxeforgotpassword = () => {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const isMatch = formData.newPassword === formData.confirmPassword && formData.confirmPassword !== "";
  const isStrong = formData.newPassword.length >= 8 && /[0-9]/.test(formData.newPassword) && /[A-Z]/.test(formData.newPassword);
  const isValidEmail = formData.email.includes("@") && formData.email.includes(".");

  return (
    <div className="bg-[#F9F6F2] min-h-screen flex flex-col justify-center items-center px-6">
      
  
      <div className="absolute top-12 text-center">
        <h2 className="text-xl font-serif italic tracking-tighter">MiraLuxe</h2>
        <p className="text-[8px] uppercase tracking-[0.5em] text-[#9D8461] mt-1 font-bold">Atelier Recovery</p>
      </div>

      <div className="w-full max-w-md bg-white p-10 md:p-14 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border border-black/5 rounded-sm">
        <header className="mb-12 text-center">
          <div className="inline-block p-4 rounded-full bg-[#F9F6F2] mb-6">
            <RefreshCcw size={28} strokeWidth={1} className="text-[#9D8461]" />
          </div>
          <h1 className="text-2xl font-serif italic mb-2 tracking-tight text-[#1A1A1A]">Reset Access</h1>
          <p className="text-[9px] uppercase tracking-[0.3em] text-slate-400">Update your administrative credentials</p>
        </header>

        <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
          
        
          <div className="group border-b border-black/10 focus-within:border-[#9D8461] transition-all duration-500">
            <label className="text-[9px] uppercase tracking-[0.3em] text-slate-400 block mb-1 font-bold">Identification Email</label>
            <div className="flex items-center">
              <Mail size={14} className="text-slate-300 mr-3" />
              <input 
                name="email" 
                type="email" 
                onChange={handleInput}
                className="w-full bg-transparent py-2 outline-none text-sm font-light" 
                placeholder="admin@miraluxe.com" 
              />
            </div>
          </div>

          {/* New Password */}
          <div className="group border-b border-black/10 focus-within:border-[#9D8461] transition-all duration-500">
            <label className="text-[9px] uppercase tracking-[0.3em] text-slate-400 block mb-1 font-bold">New Access Key</label>
            <div className="flex items-center">
              <Lock size={14} className="text-slate-300 mr-3" />
              <input 
                name="newPassword" 
                type={showPass ? "text" : "password"} 
                onChange={handleInput}
                className="w-full bg-transparent py-2 outline-none text-sm font-light tracking-[0.3em]" 
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="text-slate-300 hover:text-black transition">
                {showPass ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
              </button>
            </div>
          </div>

          {/* Confirm New Password */}
          <div className="group border-b border-black/10 focus-within:border-[#9D8461] transition-all duration-500">
            <label className="text-[9px] uppercase tracking-[0.3em] text-slate-400 block mb-1 font-bold">Verify New Key</label>
            <div className="flex items-center">
              <ShieldCheck size={14} className={isMatch ? "text-[#9D8461]" : "text-slate-300"} />
              <input 
                name="confirmPassword" 
                type={showConfirm ? "text" : "password"} 
                onChange={handleInput}
                className="w-full bg-transparent py-2 outline-none text-sm font-light tracking-[0.3em]" 
              />
              <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="text-slate-300 hover:text-black transition">
                {showConfirm ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
              </button>
            </div>
          </div>

          {/* Visual Validation Summary */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className={`flex items-center gap-2 text-[8px] uppercase tracking-widest font-bold ${isStrong ? 'text-[#9D8461]' : 'text-slate-300'}`}>
              {isStrong ? <Check size={10} /> : <X size={10} />} Strong Logic
            </div>
            <div className={`flex items-center gap-2 text-[8px] uppercase tracking-widest font-bold ${isMatch ? 'text-[#9D8461]' : 'text-slate-300'}`}>
              {isMatch ? <Check size={10} /> : <X size={10} />} Keys Matched
            </div>
          </div>

          {/* Reset Button */}
          <button 
            disabled={!isMatch || !isStrong || !isValidEmail}
            className="w-full py-5 bg-[#1A1A1A] text-white flex items-center justify-center gap-4 hover:bg-[#9D8461] transition-all duration-700 disabled:bg-slate-100 disabled:text-slate-400 group"
          >
            <span className="text-[10px] uppercase tracking-[0.5em] font-bold">Authorize Reset</span>
            <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </form>

        <p className="mt-12 text-[8px] uppercase tracking-widest text-slate-300 text-center leading-loose italic">
          Identity must be confirmed via Atelier internal logs.
        </p>
      </div>

      <button className="mt-8 text-[9px] uppercase tracking-[0.4em] text-slate-400 hover:text-black transition border-b border-transparent hover:border-black">
        Cancel & Return to Login
      </button>
    </div>
  );
};

export default Miraluxeforgotpassword;