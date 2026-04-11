import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Hash,
  Shield,
  Save,
  Camera,
  Loader2,
  CheckCircle,
  Edit3,
  X,
  ArrowLeft,
} from "lucide-react";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";

const MiraluxeUserProfile = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);

  const [profile, setProfile] = useState({
    userId: "Fetching...",
    email: "",
    fullName: "",
    location: "",
    avatar: null,
  });

  useEffect(() => {
    const fetchAdminProfile = async () => {
      const id = localStorage.getItem("adminId");

      if (!id || id === "undefined") {
        console.warn("No Admin ID found. Redirecting to login...");
        return;
      }

      try {
        setLoading(true);

        const response = await axios.get(
          `${MiraLuxe_Api}/upload/profile/${id}`,
        );

        if (response.data) {
          setProfile({
            userId: response.data.adminId,
            email: response.data.email,
            fullName: response.data.fullName || "",
            location: response.data.location || "",
            avatar: response.data.avatarUrl,
          });
          setPreviewUrl(response.data.avatarUrl);
        }
      } catch (error) {
        console.error(
          "Profile Fetch Error:",
          error.response?.data || error.message,
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAdminProfile();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile({ ...profile, avatar: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("fullName", profile.fullName);
    formData.append("location", profile.location);

    if (profile.avatar instanceof File) {
      formData.append("avatar", profile.avatar);
    }

    try {
      const adminEmail = localStorage.getItem("adminEmail");
      const response = await axios.patch(
        `${MiraLuxe_Api}/upload/profile/update/${adminEmail}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );

      if (response.status === 200) {
        localStorage.setItem("adminName", response.data.fullName);
        setLoading(false);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 3000);
      }
    } catch (error) {
      console.error("Update failed", error.response?.data || error.message);
      setLoading(false);
      alert("Failed to sync profile with Atelier servers.");
    }
  };

  return (
    <div className="bg-[#FDFCFB] min-h-screen py-20 px-6 flex justify-center">
      <div className="max-w-2xl w-full">
        <button
          onClick={() => navigate("/miraluxe/admin/dashboard")}
          className="mb-8 flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-slate-400 hover:text-black transition group"
        >
          <ArrowLeft
            size={14}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Dashboard
        </button>

        <header className="mb-12 border-b border-black/5 pb-8 flex justify-between items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#9D8461] font-bold mb-2">
              Personal Atelier
            </p>
            <h1 className="text-4xl font-serif italic text-[#1A1A1A]">
              Account Profile
            </h1>
          </div>
          <div className="bg-slate-100 p-3 rounded-full">
            <Shield size={18} className="text-slate-400" />
          </div>
        </header>

        <form
          onSubmit={handleUpdate}
          className="grid grid-cols-1 md:grid-cols-12 gap-10"
        >
          {/* Avatar Section */}
          <div className="md:col-span-4 flex flex-col items-center">
            <div className="relative group">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                className="hidden"
              />
              <div className="w-32 h-32 rounded-full border border-black/10 p-1 relative overflow-hidden">
                <div className="w-full h-full rounded-full bg-[#F9F6F2] flex items-center justify-center overflow-hidden border border-dashed border-slate-200">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User size={48} className="text-slate-200" />
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current.click()}
                className="absolute bottom-1 right-1 bg-white p-2 rounded-full shadow-lg border border-black/5 hover:bg-[#1A1A1A] hover:text-white transition-all z-10"
              >
                <Camera size={14} />
              </button>
              {previewUrl && (
                <button
                  type="button"
                  onClick={() => {
                    setPreviewUrl(null);
                    setProfile({ ...profile, avatar: null });
                  }}
                  className="absolute top-1 right-1 bg-red-50 text-red-500 p-1 rounded-full border border-red-100 hover:bg-red-500 hover:text-white transition-all z-10"
                >
                  <X size={10} />
                </button>
              )}
            </div>
            <p className="mt-4 text-[9px] uppercase tracking-widest text-slate-400 font-bold">
              Profile Identity
            </p>
          </div>

          {/* Form Fields */}
          <div className="md:col-span-8 space-y-8">
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-slate-400 font-bold flex items-center gap-2">
                <Hash size={12} /> Unique Identifier
              </label>
              <input
                type="text"
                value={profile.userId}
                disabled
                className="w-full bg-[#F9F6F2] border-b border-black/5 p-4 text-xs font-bold tracking-widest text-slate-400 cursor-not-allowed opacity-70"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-slate-400 font-bold flex items-center gap-2">
                <Mail size={12} /> Registered Email
              </label>
              <input
                type="email"
                value={profile.email}
                disabled
                className="w-full bg-[#F9F6F2] border-b border-black/5 p-4 text-xs font-light text-slate-400 cursor-not-allowed opacity-70"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-[#9D8461] font-bold flex items-center gap-2">
                <Edit3 size={12} /> Full Legal Name
              </label>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) =>
                  setProfile({ ...profile, fullName: e.target.value })
                }
                className="w-full bg-white border-b border-black/10 focus:border-[#9D8461] p-4 text-sm font-light outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-[#9D8461] font-bold flex items-center gap-2">
                <Edit3 size={12} /> Primary Location
              </label>
              <input
                type="text"
                value={profile.location}
                onChange={(e) =>
                  setProfile({ ...profile, location: e.target.value })
                }
                className="w-full bg-white border-b border-black/10 focus:border-[#9D8461] p-4 text-sm font-light outline-none transition-all"
              />
            </div>

            <div className="pt-6">
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-5 flex items-center justify-center gap-3 transition-all duration-500 font-bold uppercase tracking-[0.4em] text-[10px] shadow-xl
                  ${isSaved ? "bg-green-600 text-white" : "bg-[#1A1A1A] text-white hover:bg-[#9D8461]"}
                `}
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={14} />
                ) : isSaved ? (
                  <CheckCircle size={14} />
                ) : (
                  <Save size={14} />
                )}
                {loading
                  ? "Syncing..."
                  : isSaved
                    ? "Profile Secured"
                    : "Update Profile"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MiraluxeUserProfile;
