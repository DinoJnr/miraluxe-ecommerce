import React, { useState, useEffect } from "react";
import { Country, State, City } from "country-state-city";
import Miraluxeheader from "./Miraluxeheader";
import MiraLuxeFooter from "./MiraLuxeFooter";
import { ChevronDown, CreditCard } from "lucide-react";
import axios from "axios";
const MiraLuxe_Api = "https://miraluxe-ecommerce-2.onrender.com";
const Miraluxecheckout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    country: "Nigeria",
    countryCode: "NG",
    state: "Lagos",
    stateCode: "LA",
    city: "",
    address: "",
  });

  const allCountries = Country.getAllCountries();
  const [availableStates, setAvailableStates] = useState([]);
  const [availableCities, setAvailableCities] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("miraluxe_cart")) || [];
    setCartItems(savedCart);
  }, []);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + Number(item.price) * item.qty,
    0,
  );

  const handleFinalCheckout = async () => {
    if (
      !formData.email ||
      !formData.fullName ||
      !formData.address ||
      !formData.phone
    ) {
      alert("Please complete the shipping dossier before proceeding.");
      return;
    }

    try {
      console.log("SENDING ORDER TO BACKEND...");

      const response = await axios.post(`${MiraLuxe_Api}/order/verify`, {
        reference: "MLX-" + Date.now(),
        formData: formData,
        cartItems: cartItems,
        totalAmount: subtotal * 100,
      });

      if (response.data.success) {
        console.log("ORDER SAVED SUCCESSFULLY");
        localStorage.removeItem("miraluxe_cart");
        window.location.href = "/miraluxe/collection";
      }
    } catch (error) {
      console.error("SERVER ERROR:", error.response?.data || error.message);
      alert(
        "Error connecting to server. Is your backend running on port 5400?",
      );
    }
  };

  useEffect(() => {
    const states = State.getStatesOfCountry(formData.countryCode);
    setAvailableStates(states);
    const lagos = states.find((s) => s.name === "Lagos") || states[0];
    if (lagos) {
      setFormData((prev) => ({
        ...prev,
        state: lagos.name,
        stateCode: lagos.isoCode,
      }));
    }
  }, [formData.countryCode]);

  useEffect(() => {
    const cities = City.getCitiesOfState(
      formData.countryCode,
      formData.stateCode,
    );
    setAvailableCities(cities);
    if (cities.length > 0) {
      setFormData((prev) => ({ ...prev, city: cities[0].name }));
    }
  }, [formData.stateCode, formData.countryCode]);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCountryChange = (e) => {
    const code = e.target.value;
    const countryObj = Country.getCountryByCode(code);
    setFormData((prev) => ({
      ...prev,
      country: countryObj.name,
      countryCode: code,
    }));
  };

  const handleStateChange = (e) => {
    const code = e.target.value;
    const stateObj = State.getStateByCodeAndCountry(code, formData.countryCode);
    setFormData((prev) => ({ ...prev, state: stateObj.name, stateCode: code }));
  };

  return (
    <div className="bg-[#F9F6F2] min-h-screen flex flex-col">
      <Miraluxeheader isPageDark={true} />
      <main className="flex-1 pt-32 pb-20 px-6 lg:px-16 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7 space-y-12">
            <header>
              <h1 className="text-3xl font-serif italic mb-2">Checkout</h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">
                Direct Order Confirmation
              </p>
            </header>

            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <label className="text-[9px] uppercase tracking-widest text-slate-400 block mb-1">
                    Full Name
                  </label>
                  <input
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleInput}
                    className="w-full bg-transparent border-b border-black/10 py-2 outline-none focus:border-[#9D8461] transition-colors text-sm"
                    placeholder="John Doe"
                  />
                </div>
                <div className="relative">
                  <label className="text-[9px] uppercase tracking-widest text-slate-400 block mb-1">
                    Email Address
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInput}
                    className="w-full bg-transparent border-b border-black/10 py-2 outline-none focus:border-[#9D8461] transition-colors text-sm"
                    placeholder="john@miraluxe.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <label className="text-[9px] uppercase tracking-widest text-slate-400 block mb-1">
                    Country
                  </label>
                  <select
                    value={formData.countryCode}
                    onChange={handleCountryChange}
                    className="w-full bg-transparent border-b border-black/10 py-2 outline-none focus:border-[#9D8461] appearance-none text-sm"
                  >
                    {allCountries.map((c) => (
                      <option key={c.isoCode} value={c.isoCode}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="absolute right-0 bottom-2 opacity-30"
                    size={14}
                  />
                </div>
                <div className="relative">
                  <label className="text-[9px] uppercase tracking-widest text-slate-400 block mb-1">
                    State
                  </label>
                  <select
                    value={formData.stateCode}
                    onChange={handleStateChange}
                    className="w-full bg-transparent border-b border-black/10 py-2 outline-none focus:border-[#9D8461] appearance-none text-sm"
                  >
                    {availableStates.map((s) => (
                      <option key={s.isoCode} value={s.isoCode}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="absolute right-0 bottom-2 opacity-30"
                    size={14}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <label className="text-[9px] uppercase tracking-widest text-[#9D8461] font-bold block mb-1">
                    City
                  </label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleInput}
                    className="w-full bg-transparent border-b border-black/10 py-2 outline-none appearance-none text-sm"
                  >
                    {availableCities.map((ct) => (
                      <option key={ct.name} value={ct.name}>
                        {ct.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="absolute right-0 bottom-2 opacity-30"
                    size={14}
                  />
                </div>
                <div className="relative">
                  <label className="text-[9px] uppercase tracking-widest text-slate-400 block mb-1">
                    Phone Number
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInput}
                    className="w-full bg-transparent border-b border-black/10 py-2 outline-none text-sm"
                    placeholder="+234..."
                  />
                </div>
              </div>

              <div className="relative">
                <label className="text-[9px] uppercase tracking-widest text-slate-400 block mb-1">
                  Home Address
                </label>
                <input
                  name="address"
                  type="text"
                  value={formData.address}
                  onChange={handleInput}
                  className="w-full bg-transparent border-b border-black/10 py-2 outline-none text-sm"
                  placeholder="Suite, Street, Landmark"
                />
              </div>
            </form>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white p-10 border border-black/5 shadow-2xl sticky top-32">
              <h2 className="text-[11px] uppercase tracking-[0.4em] font-bold mb-8 border-b border-black/5 pb-4">
                Review Order
              </h2>
              <div className="space-y-6 mb-10 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-16 bg-slate-100 overflow-hidden border border-black/5">
                        <img
                          src={item.images?.[0] || item.image}
                          className="w-full h-full object-cover"
                          alt="product"
                        />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest">
                          {item.name}
                        </p>
                        <p className="text-[9px] text-slate-400 uppercase">
                          Qty: {item.qty} |{" "}
                          {item.userSelectedSize || "Standard"}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-serif italic">
                      ₦{(item.price * item.qty).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-baseline pt-4 border-t border-black/5">
                <span className="text-black font-bold uppercase text-[10px] tracking-widest">
                  Total to pay
                </span>
                <span className="text-2xl font-serif italic text-black">
                  ₦{subtotal.toLocaleString()}
                </span>
              </div>

              <button
                onClick={handleFinalCheckout}
                className="w-full mt-10 py-5 bg-[#1A1A1A] text-white flex items-center justify-center gap-4 hover:bg-[#9D8461] transition-all duration-500 shadow-lg group"
              >
                <CreditCard
                  size={16}
                  className="group-hover:scale-110 transition-transform"
                />
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold">
                  Confirm & Pay Manually
                </span>
              </button>
            </div>
          </div>
        </div>
      </main>
      <MiraLuxeFooter />
    </div>
  );
};

export default Miraluxecheckout;
